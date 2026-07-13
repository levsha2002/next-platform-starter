'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert } from './alert';
import { Card } from './card';
import { siteConfig } from '../data/site';

const interestOptions = ['General Inquiry', 'Request a Quote', 'Schedule a Consultation', 'Partnership', 'Support'];

export function LeadForm() {
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        try {
            setStatus('pending');
            setError(null);
            const myForm = event.target;
            const formData = new FormData(myForm);
            const res = await fetch('/__forms.html', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });
            if (res.status === 200) {
                setStatus('ok');
                myForm.reset();
            } else {
                setStatus('error');
                setError(`${res.status} ${res.statusText}`);
            }
        } catch (e) {
            setStatus('error');
            setError(`${e}`);
        }
    };

    if (status === 'ok') {
        return (
            <Card title="Thank you!">
                <p>
                    Your request has been received. A member of our team will reach out within one business day. In the
                    meantime, feel free to explore the rest of the site.
                </p>
            </Card>
        );
    }

    return (
        <Card title="Get in Touch">
            <form
                name="lead-inquiry"
                onSubmit={handleFormSubmit}
                className="flex flex-col gap-4"
                aria-label="Contact and lead inquiry form"
            >
                <input type="hidden" name="form-name" value="lead-inquiry" />
                <p className="hidden">
                    <label>
                        Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                    </label>
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <label className="flex flex-col flex-1 gap-1 text-sm font-medium">
                        First name *
                        <input name="first-name" type="text" autoComplete="given-name" required className="input" />
                    </label>
                    <label className="flex flex-col flex-1 gap-1 text-sm font-medium">
                        Last name *
                        <input name="last-name" type="text" autoComplete="family-name" required className="input" />
                    </label>
                </div>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    Email *
                    <input name="email" type="email" autoComplete="email" required className="input" />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    Phone
                    <input name="phone" type="tel" autoComplete="tel" className="input" />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    How can we help? *
                    <select name="interest" required defaultValue="" className="input bg-white">
                        <option value="" disabled>
                            Select an option
                        </option>
                        {interestOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    Message
                    <textarea name="message" rows={4} className="input" />
                </label>
                <label className="flex items-start gap-2 text-xs font-normal">
                    <input type="checkbox" name="consent" value="yes" required className="mt-0.5" />
                    <span>
                        By checking this box, I expressly consent to receive calls, text messages, and emails from{' '}
                        {siteConfig.company.legalName} at the contact information provided above regarding my inquiry,
                        including via automated technology. Consent is not a condition of any purchase. Message and data
                        rates may apply. I can opt out at any time. See our{' '}
                        <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>. *
                    </span>
                </label>
                <button className="btn" type="submit" disabled={status === 'pending'}>
                    {status === 'pending' ? 'Sending…' : 'Send Request'}
                </button>
                {status === 'error' && <Alert type="error">{error}</Alert>}
            </form>
        </Card>
    );
}
