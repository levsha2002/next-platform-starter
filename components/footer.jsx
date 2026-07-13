import Link from 'next/link';
import { siteConfig } from '../data/site';

export function Footer() {
    const year = new Date().getFullYear();
    const { company } = siteConfig;
    return (
        <footer className="flex flex-col gap-4 pt-16 pb-12 text-sm sm:pt-24 sm:pb-16">
            <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/contact" className="decoration-dashed text-primary underline-offset-8">
                    Contact
                </Link>
                <Link href="/privacy" className="decoration-dashed text-primary underline-offset-8">
                    Privacy Policy
                </Link>
                <Link href="/terms" className="decoration-dashed text-primary underline-offset-8">
                    Terms of Service
                </Link>
                <Link href="/disclosures" className="decoration-dashed text-primary underline-offset-8">
                    Disclosures
                </Link>
            </nav>
            <p className="text-white/70">
                {company.legalName} is a licensed insurance agency in the State of Florida — Agency License #
                {company.license}, NPN #{company.npn}. Agent: {company.agent.name}, License #{company.agent.license},
                NPN #{company.agent.npn}. Office: {company.address}.
            </p>
            <p className="text-white/70">
                Insurance products are subject to terms, conditions, availability, and underwriting review and
                approval. Quotes are estimates only and are not a contract, binder, or guarantee of coverage. No
                coverage is bound, changed, or extended until confirmed in writing by the insurance company. See our{' '}
                <Link href="/disclosures">full disclosures</Link>.
            </p>
            <p className="text-white/70">
                © {year} {company.legalName}. All rights reserved.
            </p>
        </footer>
    );
}
