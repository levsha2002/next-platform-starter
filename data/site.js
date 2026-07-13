// Central site configuration. Update these values to rebrand the entire portal
// (hero copy, metadata, legal pages, footer) from a single place.
export const siteConfig = {
    name: 'Next Platform Starter',
    tagline: 'Launch a modern, high-converting web portal in days — not months.',
    description:
        'A production-ready Next.js portal on Netlify with built-in lead capture, SEO, and compliance pages. Deploy in seconds — no configuration required.',
    url: process.env.URL || 'http://localhost:3000',
    company: {
        // TODO: replace the placeholders below with your registered business details
        // before going to production. They appear on the Privacy Policy, Terms of
        // Service, and in the site footer.
        legalName: '[Your Company Legal Name, LLC]',
        address: '[Street Address], [City], Florida [ZIP]',
        email: 'contact@example.com',
        phone: '(555) 555-5555'
    },
    social: {
        github: 'https://github.com/netlify-templates/next-platform-starter'
    }
};
