import { Markdown } from 'components/markdown';
import { siteConfig } from 'data/site';

export const metadata = {
    title: 'Terms of Service',
    description: `Terms and conditions governing your use of the ${siteConfig.name} website.`
};

const effectiveDate = 'July 10, 2026';

const terms = `
# Terms of Service

**Effective date:** ${effectiveDate}

These Terms of Service ("Terms") govern your use of this website operated by ${siteConfig.company.legalName} ("we," "us," or "our"). By accessing or using the website, you agree to be bound by these Terms. If you do not agree, do not use the website.

> **Note:** This is a template. Have it reviewed by a licensed attorney before relying on it in production.

## 1. Use of the Website

You may use this website only for lawful purposes. You agree not to interfere with the website's operation, attempt to gain unauthorized access to any systems, or use automated means to scrape or harvest data without our written permission.

## 2. No Professional Advice

Content on this website is provided for general informational purposes only and does not constitute legal, financial, insurance, or other professional advice. You should consult a qualified professional before acting on any information found here.

## 2A. Insurance Disclaimer

Nothing on this website binds, changes, or extends insurance coverage, and coverage cannot be bound, amended, or cancelled through this website, by email, or by voicemail. Quotes are estimates only, based on the information you provide, and are subject to the insurance company's underwriting review, approval, terms, conditions, and availability. See our [Disclosures](/disclosures) page for licensing information and additional insurance disclosures. In the event of any conflict between this website and an insurance policy, the terms of the policy control. Portions of this website are offered in Spanish and Russian for convenience only; the English version controls.

## 3. Intellectual Property

The website and its content (text, graphics, logos, and code) are owned by us or our licensors and are protected by copyright, trademark, and other laws. You may not reproduce or distribute content from this website without prior written consent, except as permitted for personal, non-commercial use.

## 4. User Submissions

Information you submit through our forms must be accurate and must not violate the rights of any third party. You are responsible for the information you provide. Our use of personal information is governed by our [Privacy Policy](/privacy).

## 5. Disclaimer of Warranties

THE WEBSITE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE WEBSITE WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE.

## 6. Limitation of Liability

TO THE FULLEST EXTENT PERMITTED BY LAW, WE WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATING TO YOUR USE OF THE WEBSITE. OUR TOTAL LIABILITY FOR ANY CLAIM ARISING OUT OF THESE TERMS OR THE WEBSITE WILL NOT EXCEED ONE HUNDRED U.S. DOLLARS ($100).

## 7. Indemnification

You agree to indemnify and hold us harmless from any claims, damages, or expenses (including reasonable attorneys' fees) arising out of your violation of these Terms or your misuse of the website.

## 8. Third-Party Links

The website may contain links to third-party websites. We are not responsible for the content or practices of those websites; links are provided for convenience only.

## 9. Governing Law and Venue

These Terms are governed by the laws of the State of Florida, without regard to its conflict-of-laws principles. Any dispute arising out of these Terms or the website shall be brought exclusively in the state or federal courts located in Florida, and you consent to the personal jurisdiction of those courts.

## 10. Changes to These Terms

We may revise these Terms at any time by posting an updated version on this page. Your continued use of the website after changes are posted constitutes acceptance of the revised Terms.

## 11. Contact

Questions about these Terms:

- **Email:** ${siteConfig.company.email}
- **Mail:** ${siteConfig.company.legalName}, ${siteConfig.company.address}
`;

export default function Page() {
    return (
        <div className="max-w-3xl">
            <Markdown content={terms} />
        </div>
    );
}
