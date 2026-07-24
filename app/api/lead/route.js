import { neon } from '@neondatabase/serverless';
import { siteConfig } from 'data/site';

// Lead intake: validates the submission, stores it in Neon Postgres, and sends
// a notification email via Resend. Required environment variables (set in the
// Netlify project settings):
//   DATABASE_URL      - Neon connection string
//   RESEND_API_KEY    - Resend API key
//   LEAD_NOTIFY_EMAIL - where lead notifications are sent (defaults to the
//                       agency email from data/site.js)
//   LEAD_FROM_EMAIL   - verified Resend sender (defaults to Resend's sandbox
//                       sender, which can only deliver to your own account email)

const REQUIRED_FIELDS = ['first-name', 'last-name', 'email', 'interest'];

export async function POST(request) {
    let data;
    try {
        data = await request.json();
    } catch {
        return Response.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
    }

    // Honeypot: pretend success so bots learn nothing.
    if (data['bot-field']) {
        return Response.json({ ok: true });
    }

    for (const field of REQUIRED_FIELDS) {
        if (!data[field] || typeof data[field] !== 'string' || !data[field].trim()) {
            return Response.json({ ok: false, error: `Missing required field: ${field}` }, { status: 400 });
        }
    }
    if (data.consent !== 'yes') {
        return Response.json({ ok: false, error: 'Consent is required' }, { status: 400 });
    }

    const lead = {
        firstName: data['first-name'].trim().slice(0, 100),
        lastName: data['last-name'].trim().slice(0, 100),
        email: data.email.trim().slice(0, 200),
        phone: (data.phone || '').trim().slice(0, 40),
        interest: data.interest.trim().slice(0, 100),
        message: (data.message || '').trim().slice(0, 5000),
        language: (data.language || 'en').trim().slice(0, 5)
    };

    const errors = [];

    // 1. Store in Neon
    if (process.env.DATABASE_URL) {
        try {
            const sql = neon(process.env.DATABASE_URL);
            await sql`
                CREATE TABLE IF NOT EXISTS leads (
                    id SERIAL PRIMARY KEY,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                    first_name TEXT NOT NULL,
                    last_name TEXT NOT NULL,
                    email TEXT NOT NULL,
                    phone TEXT,
                    interest TEXT NOT NULL,
                    message TEXT,
                    language TEXT,
                    consent BOOLEAN NOT NULL DEFAULT true,
                    source TEXT
                )`;
            await sql`
                INSERT INTO leads (first_name, last_name, email, phone, interest, message, language, consent, source)
                VALUES (${lead.firstName}, ${lead.lastName}, ${lead.email}, ${lead.phone}, ${lead.interest},
                        ${lead.message}, ${lead.language}, true, 'website')`;
        } catch (e) {
            console.error('Neon insert failed:', e);
            errors.push('database');
        }
    } else {
        console.error('DATABASE_URL is not configured');
        errors.push('database-not-configured');
    }

    // 2. Notify via Resend
    if (process.env.RESEND_API_KEY) {
        try {
            const to = process.env.LEAD_NOTIFY_EMAIL || siteConfig.company.email;
            const from = process.env.LEAD_FROM_EMAIL || 'M&K Agency Leads <onboarding@resend.dev>';
            const res = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    from,
                    to: [to],
                    reply_to: lead.email,
                    subject: `New lead: ${lead.interest} — ${lead.firstName} ${lead.lastName}`,
                    html: `
                        <h2>New website lead</h2>
                        <table cellpadding="4">
                            <tr><td><b>Name</b></td><td>${escapeHtml(lead.firstName)} ${escapeHtml(lead.lastName)}</td></tr>
                            <tr><td><b>Email</b></td><td>${escapeHtml(lead.email)}</td></tr>
                            <tr><td><b>Phone</b></td><td>${escapeHtml(lead.phone) || '—'}</td></tr>
                            <tr><td><b>Interest</b></td><td>${escapeHtml(lead.interest)}</td></tr>
                            <tr><td><b>Language</b></td><td>${escapeHtml(lead.language)}</td></tr>
                            <tr><td><b>Message</b></td><td>${escapeHtml(lead.message) || '—'}</td></tr>
                        </table>
                        <p>TCPA consent given via website form. Reply within one business day.</p>`
                })
            });
            if (!res.ok) {
                console.error('Resend send failed:', res.status, await res.text());
                errors.push('email');
            }
        } catch (e) {
            console.error('Resend send failed:', e);
            errors.push('email');
        }
    } else {
        console.error('RESEND_API_KEY is not configured');
        errors.push('email-not-configured');
    }

    // Succeed if the lead landed anywhere; fail only if both channels failed.
    if (errors.length >= 2) {
        return Response.json({ ok: false, error: 'Lead could not be stored or delivered' }, { status: 502 });
    }
    return Response.json({ ok: true, warnings: errors });
}

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}
