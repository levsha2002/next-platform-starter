// Central site configuration. Update these values to rebrand the entire portal
// (hero copy, metadata, legal pages, footer) from a single place.
export const siteConfig = {
    name: 'Kozlov Insurance Agency',
    tagline: 'Auto, Home & Life Insurance in Florida City, FL',
    description:
        'Get a free, no-obligation insurance quote from a licensed local agent. Auto, home, renters, life, and business insurance for Florida City, Homestead, and all of Miami-Dade County.',
    url: process.env.URL || 'http://localhost:3000',
    company: {
        // TODO: if the agency operates as a registered legal entity (LLC/Corp),
        // replace legalName with the exact registered entity name.
        legalName: 'Mikhail Kozlov, Licensed Insurance Agent',
        ownerName: 'Mikhail Kozlov',
        address: '33550 South Dixie Highway, Ste 102, Florida City, FL 33034',
        email: 'mikhailkozlov@allstate.com',
        phone: '(305) 247-8877',
        phoneHref: 'tel:+13052478877',
        license: 'W639521',
        npn: '17798891',
        county: 'Miami-Dade'
    }
};
