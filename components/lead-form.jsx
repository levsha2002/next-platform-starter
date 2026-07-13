'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert } from './alert';
import { Card } from './card';
import { useLang } from './language-provider';
import { siteConfig } from '../data/site';

export function LeadForm() {
    const { lang, t } = useLang();
    const f = t.form;
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        try {
            setStatus('pending');
            setError(null);
            const myForm = event.target;
            const formData = new FormData(myForm);
            const payload = Object.fromEntries(formData.entries());
            const res = await fetch('/api/lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                setStatus('ok');
                myForm.reset();
            } else {
                const body = await res.json().catch(() => ({}));
                setStatus('error');
                setError(body.error || `${res.status} ${res.statusText}`);
            }
        } catch (e) {
            setStatus('error');
            setError(`${e}`);
        }
    };

    if (status === 'ok') {
        return (
            <Card title={f.thanksTitle}>
                <p>{f.thanksText}</p>
            </Card>
        );
    }

    return (
        <Card title={f.cardTitle}>
            <form
                name="lead-inquiry"
                onSubmit={handleFormSubmit}
                className="flex flex-col gap-4"
                aria-label={f.cardTitle}
            >
                <input type="hidden" name="form-name" value="lead-inquiry" />
                <input type="hidden" name="language" value={lang} />
                <p className="hidden">
                    <label>
                        Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                    </label>
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <label className="flex flex-col flex-1 gap-1 text-sm font-medium">
                        {f.firstName} *
                        <input name="first-name" type="text" autoComplete="given-name" required className="input" />
                    </label>
                    <label className="flex flex-col flex-1 gap-1 text-sm font-medium">
                        {f.lastName} *
                        <input name="last-name" type="text" autoComplete="family-name" required className="input" />
                    </label>
                </div>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    {f.email} *
                    <input name="email" type="email" autoComplete="email" required className="input" />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    {f.phone}
                    <input name="phone" type="tel" autoComplete="tel" className="input" />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    {f.interest} *
                    <select name="interest" required defaultValue="" className="input bg-white">
                        <option value="" disabled>
                            {f.selectOption}
                        </option>
                        {f.interestOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    {f.message}
                    <textarea name="message" rows={4} className="input" />
                </label>
                <label className="flex items-start gap-2 text-xs font-normal">
                    <input type="checkbox" name="consent" value="yes" required className="mt-0.5" />
                    <span>
                        {f.consentPrefix} {siteConfig.company.legalName} {f.consentSuffix}{' '}
                        <Link href="/privacy">{f.privacyPolicy}</Link> {f.and} <Link href="/terms">{f.terms}</Link>. *
                    </span>
                </label>
                <button className="btn" type="submit" disabled={status === 'pending'}>
                    {status === 'pending' ? f.sending : f.submit}
                </button>
                {status === 'error' && <Alert type="error">{error}</Alert>}
            </form>
        </Card>
    );
}
