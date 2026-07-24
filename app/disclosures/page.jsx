import { Markdown } from 'components/markdown';
import { siteConfig } from 'data/site';

export const metadata = {
    title: 'Disclosures',
    description: `Licensing information and insurance disclosures for ${siteConfig.name}.`
};

const { company } = siteConfig;

const content = `
# Disclosures

> **Note:** This page is a template prepared for attorney review. Have it reviewed by a Florida-licensed attorney and by the carrier's advertising compliance department before relying on it in production.

## Licensing

${company.legalName} is a licensed insurance agency in the State of Florida:

- **Florida Agency License #:** ${company.license}
- **Agency National Producer Number (NPN):** ${company.npn}
- **Principal Agent:** ${company.agent.name} — License #${company.agent.license}, NPN #${company.agent.npn}
- **Office:** ${company.address}
- **Phone:** ${company.phone}

License status can be verified through the Florida Department of Financial Services licensee search at [licenseesearch.fldfs.com](https://licenseesearch.fldfs.com/).

## Carrier Affiliation

${company.legalName} and its agents are appointed with Allstate and affiliated companies. Allstate and its logo are registered trademarks of Allstate Insurance Company. This website is operated by the agent's office and is not the official website of Allstate Insurance Company. *(Confirm the exact required affiliation wording and obtain website approval from Allstate's agency marketing/compliance program before publishing.)*

## No Coverage Bound

Nothing on this website binds, changes, or extends insurance coverage. Coverage cannot be bound, amended, or cancelled through this website, by email, or by voicemail. No coverage is in effect until confirmed in writing by the insurance company.

## Quotes Are Estimates

Any premium quotes or rate information provided through this website or in follow-up communications are estimates only and are based on the information you provide. Final rates and eligibility are determined by the insurance company after underwriting review and are subject to its terms, conditions, and availability. Discounts are subject to eligibility requirements and may vary.

## Not Professional Advice

Content on this website is for general informational purposes only and is not legal, tax, financial, or professional advice, and does not amend, alter, or supplement any insurance policy. Read your policy documents carefully — in the event of a conflict, the terms of the policy control.

## Communications, Calls, and Text Messages

By submitting a form with your consent, you authorize us to contact you by phone, text message (SMS), and email regarding your inquiry, including via automated technology. Consent is not a condition of purchase. Message frequency varies; message and data rates may apply. Reply STOP to cancel text messages or HELP for help. See our [Privacy Policy](/privacy) for details on how your information is handled.

## Translations

Portions of this website are offered in Spanish and Russian for convenience only. In the event of any conflict or discrepancy, the English-language version of this website, our [Privacy Policy](/privacy), our [Terms of Service](/terms), and these Disclosures controls. Insurance policies and related documents are issued in English.

## Contact

Questions about these disclosures: **${company.email}** or **${company.phone}**.
`;

export default function Page() {
    return (
        <div className="max-w-3xl">
            <Markdown content={content} />
        </div>
    );
}
