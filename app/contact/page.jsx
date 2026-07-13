import { LeadForm } from 'components/lead-form';
import { siteConfig } from 'data/site';

export const metadata = {
    title: 'Contact Us',
    description: `Get in touch with ${siteConfig.name}. Request a quote or schedule a free consultation — we respond within one business day.`
};

export default function Page() {
    return (
        <div className="flex flex-col gap-12 sm:gap-16">
            <section className="flex flex-col gap-4">
                <h1>Contact Us</h1>
                <p className="text-lg">
                    Tell us about your project and we&apos;ll get back to you within one business day. No spam, no
                    obligation — just a conversation about how we can help.
                </p>
            </section>
            <section className="grid gap-8 md:grid-cols-5">
                <div className="md:col-span-3">
                    <LeadForm />
                </div>
                <div className="flex flex-col gap-4 md:col-span-2">
                    <h2 className="text-xl">Other ways to reach us</h2>
                    <p className="text-sm">
                        <strong>Email:</strong>{' '}
                        <a href={`mailto:${siteConfig.company.email}`}>{siteConfig.company.email}</a>
                    </p>
                    <p className="text-sm">
                        <strong>Phone:</strong> <a href={`tel:${siteConfig.company.phone}`}>{siteConfig.company.phone}</a>
                    </p>
                    <p className="text-sm">
                        <strong>Address:</strong> {siteConfig.company.address}
                    </p>
                    <p className="text-sm text-white/70">
                        Business hours: Monday–Friday, 9:00 AM–5:00 PM ET. Inquiries submitted after hours are answered
                        the next business day.
                    </p>
                </div>
            </section>
        </div>
    );
}
