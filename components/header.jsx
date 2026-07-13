import Link from 'next/link';
import { LanguageSwitcher } from './language-provider';
import { siteConfig } from '../data/site';

const navItems = [
    { linkText: 'Home', href: '/' },
    { linkText: 'Contact', href: '/contact' }
];

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-4 pt-6 pb-12 sm:pt-12 md:pb-16">
            <Link href="/" className="text-lg font-bold tracking-tight no-underline sm:text-xl">
                {siteConfig.name}
            </Link>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {navItems.map((item) => (
                    <li key={item.href}>
                        <Link href={item.href} className="inline-flex px-1.5 py-1 sm:px-3 sm:py-2">
                            {item.linkText}
                        </Link>
                    </li>
                ))}
            </ul>
            <div className="flex items-center gap-4 ml-auto">
                <a href={siteConfig.company.phoneHref} className="hidden text-sm font-bold sm:inline">
                    {siteConfig.company.phone}
                </a>
                <LanguageSwitcher />
            </div>
        </nav>
    );
}
