import { ContactContent } from 'components/contact-content';
import { siteConfig } from 'data/site';

export const metadata = {
    title: 'Contact Us',
    description: `Get in touch with ${siteConfig.name}. Request a free insurance quote — we respond within one business day. ${siteConfig.company.phone}.`
};

export default function Page() {
    return <ContactContent />;
}
