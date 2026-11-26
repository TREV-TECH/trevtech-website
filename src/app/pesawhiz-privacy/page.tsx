import type { Metadata } from 'next';
import LegalPage, { ContactBox, H2, List } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | PesaWhiz',
  description: 'How the PesaWhiz SACCO mobile banking app collects, uses and protects your personal data.',
};

export default function PesaWhizPrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated="November 26, 2026">
      <p>
        <strong>PesaWhiz</strong> is a mobile banking application that lets members of partner Savings and
        Credit Co-operative Societies (&quot;SACCOs&quot;) access their accounts. The app is developed and
        operated by <strong>TrevTech Solutions</strong> (&quot;we&quot;, &quot;us&quot;) on behalf of your SACCO.
      </p>
      <p>
        This Privacy Policy explains what personal data the PesaWhiz app collects, why, who it is shared with,
        and the choices you have. We process personal data in line with the Kenya Data Protection Act, 2019.
        By using PesaWhiz you acknowledge this policy.
      </p>

      <H2>1. Data We Collect</H2>
      <p>We only collect the data needed to open and run your SACCO account through the app:</p>
      <List>
        <li><strong>Identity details:</strong> full name, national ID number, and date of birth, provided when you register.</li>
        <li><strong>Contact details:</strong> mobile phone number (required) and email address (optional).</li>
        <li>
          <strong>Photos for identity verification (KYC):</strong> a selfie and a photo of your identity document,
          taken with your camera or chosen by you from your gallery during registration. The app only accesses
          the photo you take or choose; it does not browse or upload your photo library.
        </li>
        <li><strong>Security information:</strong> your PIN (always encrypted before it leaves your device; we never see or store it in readable form) and the answers to your security questions used for PIN recovery.</li>
        <li><strong>Financial information:</strong> savings and loan balances, loan applications and repayments, deposits, withdrawals, transfers, bill and airtime payments, and the M-Pesa numbers used for them.</li>
        <li><strong>Device information:</strong> an app-generated device identifier used to recognise your trusted device, and a push notification token.</li>
      </List>
      <p>
        PesaWhiz does <strong>not</strong> collect your location, contacts, call logs, SMS messages, or
        biometric data, and does not contain advertising or advertising trackers.
      </p>

      <H2>2. How We Use Your Data</H2>
      <List>
        <li>To register you and verify your identity as required by Know Your Customer (KYC) and anti-money-laundering rules.</li>
        <li>To sign you in securely and protect your account, including one-time password (OTP) checks and device recognition.</li>
        <li>To show your balances and statements and to process the transactions you request.</li>
        <li>To assess and manage loan applications under your SACCO&apos;s credit policy.</li>
        <li>To send transaction alerts, security notices and service messages by push notification or SMS.</li>
        <li>To detect and prevent fraud and to meet legal, regulatory and audit obligations.</li>
        <li>To provide customer support.</li>
      </List>

      <H2>3. Who We Share Your Data With</H2>
      <p>We do not sell your personal data. We share it only where needed to provide the service:</p>
      <List>
        <li><strong>Your SACCO</strong>, which holds your member account and makes lending decisions.</li>
        <li><strong>Payment partners</strong> such as Safaricom M-Pesa and bill or airtime providers, only the details needed to complete a transaction you request.</li>
        <li><strong>Infrastructure providers</strong> that host our systems and deliver notifications (including Google Firebase Cloud Messaging), bound by confidentiality and data protection obligations.</li>
        <li><strong>Regulators and authorities</strong>, such as SASRA, the Financial Reporting Centre or law enforcement, when the law requires it.</li>
      </List>

      <H2>4. How We Protect Your Data</H2>
      <List>
        <li>All communication between the app and our servers uses HTTPS (TLS).</li>
        <li>Sensitive data, including your PIN, is additionally encrypted end-to-end with AES-256-GCM and RSA-OAEP.</li>
        <li>Sign-in requires your PIN and a one-time password, and access is tied to your registered device.</li>
        <li>Access to member data by staff is restricted to those who need it for their role.</li>
      </List>
      <p>
        No system is completely secure. Keep your PIN private, never share an OTP with anyone (including people
        claiming to be from your SACCO), and report suspicious activity to us immediately.
      </p>

      <H2>5. How Long We Keep Data</H2>
      <p>
        We keep your data while your account is active. After closure, financial and KYC records are kept for
        as long as the law requires, usually <strong>7 years</strong>, and are then deleted. Data not covered
        by a legal retention duty, such as your push notification token, is deleted when your account is closed.
      </p>

      <H2 id="delete-account">6. Deleting Your Account and Data</H2>
      <p>To request deletion of your PesaWhiz account and associated data:</p>
      <List>
        <li>Email <a href="mailto:support@trevtech.co.ke?subject=PesaWhiz%20account%20deletion" style={{ color: '#1f8a3e' }}>support@trevtech.co.ke</a> with the subject &quot;PesaWhiz account deletion&quot; from your registered email, or message us on WhatsApp from your registered phone number.</li>
        <li>Include your full name and registered phone number. We may contact you to confirm your identity.</li>
        <li>We will process the request within <strong>30 days</strong>. Your app access, device registration, notification token and security answers are deleted. Records your SACCO must keep by law (for example transaction history and KYC records) are retained only for the required period and then deleted.</li>
      </List>
      <p>Closing your SACCO membership itself, or withdrawing your savings, is handled by your SACCO under its by-laws.</p>

      <H2>7. Your Rights</H2>
      <p>Under the Data Protection Act, 2019 you have the right to:</p>
      <List>
        <li>be informed of how your data is used;</li>
        <li>access the personal data we hold about you;</li>
        <li>have inaccurate data corrected;</li>
        <li>object to processing or request deletion, subject to legal retention duties;</li>
        <li>lodge a complaint with the Office of the Data Protection Commissioner (ODPC).</li>
      </List>
      <p>To exercise these rights, contact us using the details below.</p>

      <H2>8. Children</H2>
      <p>
        PesaWhiz is only for SACCO members aged <strong>18 and over</strong>. We do not knowingly collect data
        from anyone under 18. If you believe a minor has registered, contact us and we will remove the data.
      </p>

      <H2>9. Changes to This Policy</H2>
      <p>
        We may update this policy when our practices or the law change. We will notify you in the app before
        significant changes take effect, and the date at the top of this page will show the latest version.
      </p>

      <H2>10. Contact Us</H2>
      <ContactBox />
    </LegalPage>
  );
}
