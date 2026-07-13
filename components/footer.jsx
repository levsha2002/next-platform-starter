import Link from 'next/link';
import { siteConfig } from '../data/site';

export function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="flex flex-col gap-4 pt-16 pb-12 sm:pt-24 sm:pb-16">
            <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link href="/contact" className="decoration-dashed text-primary underline-offset-8">
                    Contact
                </Link>
                <Link href="/privacy" className="decoration-dashed text-primary underline-offset-8">
                    Privacy Policy
                </Link>
                <Link href="/terms" className="decoration-dashed text-primary underline-offset-8">
                    Terms of Service
                </Link>
                <Link
                    href="https://docs.netlify.com/frameworks/next-js/overview/"
                    className="decoration-dashed text-primary underline-offset-8"
                >
                    Next.js on Netlify
                </Link>
            </nav>
            <p className="text-sm text-white/70">
                © {year} {siteConfig.company.legalName}. All rights reserved.
            </p>
        </footer>
    );
}
