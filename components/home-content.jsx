'use client';

import Link from 'next/link';
import { Card } from './card';
import { LeadForm } from './lead-form';
import { useLang } from './language-provider';
import { siteConfig } from '../data/site';

export function HomeContent() {
    const { t } = useLang();
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            <section>
                <h1 className="mb-4">{t.hero.title}</h1>
                <p className="mb-6 text-lg">{t.hero.subtitle}</p>
                <div className="flex flex-wrap gap-4">
                    <Link href="/contact" className="btn btn-lg sm:min-w-64">
                        {t.hero.ctaPrimary}
                    </Link>
                    <a
                        href={siteConfig.company.phoneHref}
                        className="btn btn-lg bg-white/10 text-white hover:bg-white/20"
                    >
                        {t.hero.ctaSecondary}
                    </a>
                </div>
            </section>
            <section className="grid gap-6 sm:grid-cols-3">
                {t.trust.map(({ title, text }) => (
                    <Card key={title} title={title}>
                        <p>{text}</p>
                    </Card>
                ))}
            </section>
            <section className="flex flex-col gap-6">
                <h2>{t.services.title}</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {t.services.items.map(({ title, text }) => (
                        <Card key={title} title={title}>
                            <p>{text}</p>
                        </Card>
                    ))}
                </div>
            </section>
            <section id="quote" className="flex flex-col gap-4">
                <h2>{t.homeCta.title}</h2>
                <p className="text-lg">{t.homeCta.text}</p>
                <div className="w-full md:max-w-xl">
                    <LeadForm />
                </div>
            </section>
        </div>
    );
}
