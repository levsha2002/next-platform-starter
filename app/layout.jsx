import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { LanguageProvider } from '../components/language-provider';
import { siteConfig } from '../data/site';

export const metadata = {
    metadataBase: new URL(siteConfig.url),
    title: {
        template: `%s | ${siteConfig.name}`,
        default: `${siteConfig.name} — ${siteConfig.tagline}`
    },
    description: siteConfig.description,
    openGraph: {
        type: 'website',
        siteName: siteConfig.name,
        title: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url
    },
    twitter: {
        card: 'summary_large_image',
        title: siteConfig.name,
        description: siteConfig.description
    },
    robots: {
        index: true,
        follow: true
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-white bg-blue-900">
                <LanguageProvider>
                    <div className="flex flex-col min-h-screen px-6 bg-noise sm:px-12">
                        <div className="flex flex-col w-full max-w-5xl mx-auto grow">
                            <Header />
                            <main className="grow">{children}</main>
                            <Footer />
                        </div>
                    </div>
                </LanguageProvider>
            </body>
        </html>
    );
}
