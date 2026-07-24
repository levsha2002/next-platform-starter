'use client';

import { LeadForm } from './lead-form';
import { useLang } from './language-provider';
import { siteConfig } from '../data/site';

export function ContactContent() {
    const { t } = useLang();
    const c = t.contact;
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            <section className="flex flex-col gap-4">
                <h1>{c.title}</h1>
                <p className="text-lg">{c.intro}</p>
            </section>
            <section className="grid gap-8 md:grid-cols-5">
                <div className="md:col-span-3">
                    <LeadForm />
                </div>
                <div className="flex flex-col gap-4 md:col-span-2">
                    <h2 className="text-xl">{c.otherWays}</h2>
                    <p className="text-sm">
                        <strong>{c.emailLabel}:</strong>{' '}
                        <a href={`mailto:${siteConfig.company.email}`}>{siteConfig.company.email}</a>
                    </p>
                    <p className="text-sm">
                        <strong>{c.phoneLabel}:</strong>{' '}
                        <a href={siteConfig.company.phoneHref}>{siteConfig.company.phone}</a>
                    </p>
                    <p className="text-sm">
                        <strong>{c.addressLabel}:</strong> {siteConfig.company.address}
                    </p>
                    <p className="text-sm text-white/70">{c.hours}</p>
                </div>
            </section>
        </div>
    );
}
