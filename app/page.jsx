import Link from 'next/link';
import { Card } from 'components/card';
import { ContextAlert } from 'components/context-alert';
import { LeadForm } from 'components/lead-form';
import { Markdown } from 'components/markdown';
import { RandomQuote } from 'components/random-quote';
import { siteConfig } from 'data/site';
import { getNetlifyContext } from 'utils';

const contextExplainer = `
The card below is rendered on the server based on the value of \`process.env.CONTEXT\`
([docs](https://docs.netlify.com/configure-builds/environment-variables/#build-metadata)):
`;

const preDynamicContentExplainer = `
The card content below is fetched by the client-side from \`/quotes/random\` (see file \`app/quotes/random/route.js\`) with a different quote shown on each page load:
`;

const trustPoints = [
    {
        title: 'Fast response',
        text: 'Every inquiry gets a reply within one business day — usually much sooner.'
    },
    {
        title: 'No obligation',
        text: 'A consultation is free and comes with zero pressure. You decide if we are a fit.'
    },
    {
        title: 'Privacy first',
        text: 'Your information is never sold and is handled per our published Privacy Policy.'
    }
];

const ctx = getNetlifyContext();

export default function Page() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            <section>
                <ContextAlert className="mb-6" />
                <h1 className="mb-4">{siteConfig.tagline}</h1>
                <p className="mb-6 text-lg">{siteConfig.description}</p>
                <div className="flex flex-wrap gap-4">
                    <Link href="/contact" className="btn btn-lg sm:min-w-64">
                        Get a Free Consultation
                    </Link>
                    <Link
                        href="https://docs.netlify.com/frameworks/next-js/overview/"
                        className="btn btn-lg bg-white/10 text-white hover:bg-white/20"
                    >
                        Read the Docs
                    </Link>
                </div>
            </section>
            <section className="grid gap-6 sm:grid-cols-3">
                {trustPoints.map(({ title, text }) => (
                    <Card key={title} title={title}>
                        <p>{text}</p>
                    </Card>
                ))}
            </section>
            {!!ctx && (
                <section className="flex flex-col gap-4">
                    <Markdown content={contextExplainer} />
                    <RuntimeContextCard />
                </section>
            )}
            <section className="flex flex-col gap-4">
                <Markdown content={preDynamicContentExplainer} />
                <RandomQuote />
            </section>
            <section id="contact" className="flex flex-col gap-4">
                <h2>Ready to get started?</h2>
                <p className="text-lg">
                    Tell us what you need and we&apos;ll follow up within one business day.
                </p>
                <div className="w-full md:max-w-xl">
                    <LeadForm />
                </div>
            </section>
        </div>
    );
}

function RuntimeContextCard() {
    const title = `Netlify Context: running in ${ctx} mode.`;
    if (ctx === 'dev') {
        return (
            <Card title={title}>
                <p>Next.js will rebuild any page you navigate to, including static pages.</p>
            </Card>
        );
    } else {
        const now = new Date().toISOString();
        return (
            <Card title={title}>
                <p>This page was statically-generated at build time ({now}).</p>
            </Card>
        );
    }
}
