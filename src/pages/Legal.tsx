import type { ReactNode } from 'react';
import { PageBody, PageHero } from '../components';
import type { Crumb } from '../site';

const CONTACT = 'shamar.morrison2000@gmail.com';
const Email = ({ subject }: { subject?: string }) =>
  <a href={`mailto:${CONTACT}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}>{CONTACT}</a>;

interface Section { id: string; title: string; body: ReactNode }

function LegalDocument({ crumbs, title, intro, updated, sections }: {
  crumbs: Crumb[]; title: string; intro: string; updated: string; sections: Section[];
}) {
  return <>
    <PageHero crumbs={crumbs} title={title} intro={intro} note={`Last updated ${updated}`} />
    <PageBody as="article">
      <nav className="toc" aria-label="On this page"><h2>On this page</h2><ol>
        {sections.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}
      </ol></nav>
      {sections.map((s, i) => <section key={s.id} className="legal-section" aria-labelledby={s.id}>
        <h2 id={s.id}><span className="legal-number">{i + 1}.</span> {s.title}</h2>
        {s.body}
      </section>)}
    </PageBody>
  </>;
}

export const privacyPath = '/privacy';
export const privacyCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Privacy policy', path: privacyPath }];

const privacySections: Section[] = [
  { id: 'introduction', title: 'Introduction', body: <p>
    Recurr (“we,” “our,” or “us”) respects your privacy and is committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you use the Recurr mobile application (the “App”) and our practices for collecting, using, maintaining, protecting, and disclosing that information.
  </p> },
  { id: 'information-we-collect', title: 'Information We Collect', body: <>
    <p>We collect information from and about users of our App, including:</p>
    <ul>
      <li><strong>Personal Information:</strong> When you sign in with Google, we collect your email address and basic profile information to create and manage your account.</li>
      <li><strong>Subscription Data:</strong> We store the subscription details you enter into the App, such as service names, costs, billing cycles, and renewal dates.</li>
      <li><strong>Usage Details:</strong> We may collect non-personal tracking information, such as usage patterns, to improve the functionality of the App.</li>
    </ul>
  </> },
  { id: 'how-we-use-your-information', title: 'How We Use Your Information', body: <>
    <p>We use information that we collect about you or that you provide to us, including any personal information:</p>
    <ul>
      <li>To provide you with the App and its contents (e.g., tracking your subscriptions).</li>
      <li>To sync your data across your devices using cloud services.</li>
      <li>To notify you about upcoming subscription renewals or changes to our App.</li>
      <li>To improve our App and deliver a better and more personalized service.</li>
    </ul>
  </> },
  { id: 'data-storage-and-security', title: 'Data Storage and Security', body: <p>
    Your data is stored securely in the cloud using industry-standard providers (e.g., Google Firebase). We implement measures designed to protect your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. However, the transmission of information via the internet is not completely secure, and we cannot guarantee the security of your personal information transmitted to our App.
  </p> },
  { id: 'third-party-services', title: 'Third-Party Services', body: <>
    <p>We may use third-party services that collect, monitor, and analyze this type of information in order to increase our App’s functionality. These third-party service providers have their own privacy policies addressing how they use such information.</p>
    <p><strong>Google Sign-In:</strong> We use Google Sign-In for authentication. By using this feature, you authorize us to access your Google account information as specified during the sign-in process.</p>
  </> },
  { id: 'your-rights', title: 'Your Rights', body: <p>
    You have the right to access, correct, or delete your personal information. You can delete your account and all associated data directly within the App settings. If you have any issues, you may contact us to request the deletion of your data.
  </p> },
  { id: 'delete-account', title: 'Account Deletion', body: <>
    <p>You can request deletion of your Recurr account and all associated data at any time.</p>
    <div className="legal-callouts">
      <div className="legal-callout"><h3>In the app</h3><p>Open Recurr, go to Settings &gt; Delete Account, and confirm the deletion.</p></div>
      <div className="legal-callout"><h3>By email</h3><p>If you cannot access the app or have uninstalled it, email <Email subject="Recurr Account Deletion Request" /> from the Google account you used to sign in to Recurr, with the subject “Recurr Account Deletion Request”. We will delete your account and data within 30 days of receiving your request.</p></div>
    </div>
    <p><strong>What is deleted:</strong> Your account, email address, basic profile information, and all subscription data stored in the app (service names, costs, billing cycles, and renewal dates). We do not keep a copy of this data after deletion.</p>
  </> },
  { id: 'childrens-privacy', title: 'Children’s Privacy', body: <p>
    Our App is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we learn we have collected or received personal information from a child under 13 without verification of parental consent, we will delete that information.
  </p> },
  { id: 'changes-to-this-policy', title: 'Changes to Our Privacy Policy', body: <p>
    It is our policy to post any changes we make to our privacy policy on this page associated with the App. The date the privacy policy was last revised is identified at the top of the page. You are responsible for periodically visiting our App or this policy to check for any changes.
  </p> },
  { id: 'contact', title: 'Contact Information', body: <p>
    To ask questions or comment about this privacy policy and our privacy practices, contact us at: <Email />.
  </p> },
];

export function Privacy() {
  return <LegalDocument crumbs={privacyCrumbs} title="Privacy policy" updated="September 20, 2026"
    intro="What information Recurr collects, how it is used and protected, and how to delete your account."
    sections={privacySections} />;
}

export const termsPath = '/terms';
export const termsCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Terms of service', path: termsPath }];

const termsSections: Section[] = [
  { id: 'introduction', title: 'Introduction', body: <p>
    Welcome to Recurr. These Terms of Service (“Terms”) govern your use of the Recurr mobile application and related services (collectively, the “Service”). By accessing or using the Service, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use the Service.
  </p> },
  { id: 'description-of-service', title: 'Description of Service', body: <p>
    Recurr is a subscription management tool designed to help users track their recurring expenses, subscriptions, and payment dates. The Service allows you to input subscription details, receive notifications, and view spending insights.
  </p> },
  { id: 'user-accounts', title: 'User Accounts', body: <p>
    To use certain features of the Service, you may be required to sign in using a Google Account (“Account”). You are responsible for maintaining the confidentiality of your Account login information and for all activities that occur under your Account. You agree to immediately notify us of any unauthorized use of your Account.
  </p> },
  { id: 'privacy-and-data-security', title: 'Privacy And Data Security', body: <p>
    Your privacy is important to us. Our <a href="/privacy">Privacy Policy</a> explains how we collect, use, and protect your personal information. By using the Service, you agree to the terms of our Privacy Policy.
  </p> },
  { id: 'prohibited-uses', title: 'Prohibited Uses', body: <>
    <p>You agree not to use the Service for any unlawful purpose or in any way that could damage, disable, overburden, or impair the Service.</p>
    <ul>
      <li>Do not attempt to gain unauthorized access to any part of the Service.</li>
      <li>Do not use any automated means to access the Service without our permission.</li>
      <li>Do not interfere with the proper working of the Service.</li>
    </ul>
  </> },
  { id: 'intellectual-property', title: 'Intellectual Property', body: <p>
    The Service and its original content, features, and functionality are and will remain the exclusive property of Recurr and its licensors. The Service is protected by copyright, trademark, and other laws.
  </p> },
  { id: 'termination', title: 'Termination', body: <p>
    We may terminate or suspend your access to the Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
  </p> },
  { id: 'disclaimer-of-warranties', title: 'Disclaimer of Warranties', body: <p>
    The Service is provided on an “AS IS” and “AS AVAILABLE” basis. Recurr makes no warranties, expressed or implied, regarding the operation or availability of the Service.
  </p> },
  { id: 'limitation-of-liability', title: 'Limitation of Liability', body: <p>
    In no event shall Recurr, its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
  </p> },
  { id: 'changes-to-terms', title: 'Changes to Terms', body: <p>
    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any significant changes. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
  </p> },
  { id: 'contact', title: 'Contact Us', body: <p>
    If you have any questions about these Terms, please contact us at <Email />.
  </p> },
];

export function Terms() {
  return <LegalDocument crumbs={termsCrumbs} title="Terms of service" updated="January 3, 2026"
    intro="The terms that apply when you use the Recurr app and its related services."
    sections={termsSections} />;
}
