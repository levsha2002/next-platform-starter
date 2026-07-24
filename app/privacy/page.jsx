import { Markdown } from 'components/markdown';
import { siteConfig } from 'data/site';

export const metadata = {
    title: 'Privacy Policy',
    description: `How ${siteConfig.name} collects, uses, and protects your personal information.`
};

const effectiveDate = 'July 10, 2026';

const policy = `
# Privacy Policy

**Effective date:** ${effectiveDate}

This Privacy Policy describes how ${siteConfig.company.legalName} ("we," "us," or "our"), located at ${siteConfig.company.address}, collects, uses, and shares information about you when you visit this website or submit information through our forms.

> **Note:** This is a template policy. Have it reviewed by a licensed attorney before relying on it in production.

## 1. Information We Collect

- **Information you provide:** name, email address, phone number, and any details you include when you submit a contact or feedback form.
- **Information collected automatically:** standard server logs (IP address, browser type, pages visited) and, if enabled, analytics data collected via cookies or similar technologies.

## 2. How We Use Your Information

We use the information we collect to:

- Respond to your inquiries and provide requested services;
- Send you communications you have consented to receive;
- Improve our website, services, and marketing;
- Comply with legal obligations and protect our legal rights.

We do **not** sell your personal information.

## 3. Communications and Your Consent

If you provide your phone number and consent on our forms, we may contact you by phone, text message, or email regarding your inquiry, consistent with the Telephone Consumer Protection Act (TCPA). Consent is not a condition of purchase. You may opt out at any time by replying STOP to a text message, using the unsubscribe link in an email, or contacting us at ${siteConfig.company.email}. Marketing emails comply with the CAN-SPAM Act.

## 4. Sharing of Information

We may share information with service providers who process it on our behalf (e.g., website hosting and form processing by Netlify, Inc.), with professional advisors, or when required by law. We require service providers to protect your information and use it only for the services they provide to us.

**Insurance quotes and applications.** If you request an insurance quote or apply for coverage, information you provide may be shared with insurance carriers (including Allstate and affiliated companies), rating and underwriting services, and related service providers solely for the purpose of obtaining quotes, underwriting, and servicing your policy, consistent with applicable insurance privacy laws (including the Gramm-Leach-Bliley Act and Fla. Stat. ch. 626 privacy provisions).

**Translations.** Portions of this website are offered in Spanish and Russian for convenience. In case of any discrepancy, the English version of this policy controls.

## 5. Data Security and Breach Notification

We use commercially reasonable safeguards to protect personal information. In accordance with the Florida Information Protection Act (Fla. Stat. § 501.171), we will notify affected Florida residents of a breach of security involving their personal information as required by law.

## 6. Your Privacy Rights

Depending on your state of residence, you may have the right to access, correct, delete, or obtain a copy of the personal information we hold about you, and to opt out of certain processing. Florida residents may have additional rights under the Florida Digital Bill of Rights (Fla. Stat. §§ 501.701–501.722) to the extent it applies. To exercise any of these rights, contact us at ${siteConfig.company.email}. We will not discriminate against you for exercising your rights.

## 7. Children's Privacy

This website is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe a child has provided us personal information, contact us and we will delete it.

## 8. Data Retention

We retain personal information only as long as necessary for the purposes described in this policy or as required by law, after which it is deleted or de-identified.

## 9. Changes to This Policy

We may update this policy from time to time. The "Effective date" above reflects the latest revision. Material changes will be posted on this page.

## 10. Contact Us

Questions about this policy or your personal information:

- **Email:** ${siteConfig.company.email}
- **Phone:** ${siteConfig.company.phone}
- **Mail:** ${siteConfig.company.legalName}, ${siteConfig.company.address}
`;

export default function Page() {
    return (
        <div className="max-w-3xl">
            <Markdown content={policy} />
        </div>
    );
}
