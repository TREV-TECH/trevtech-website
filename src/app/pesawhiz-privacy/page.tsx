import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | PesaWhiz',
  description: 'Privacy Policy for PesaWhiz mobile banking application.',
};

export default function PesaWhizPrivacyPolicy() {
  return (
    <section style={{ paddingTop: '150px', paddingBottom: '80px', background: '#f5f9ff', minHeight: '100vh' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', borderRadius: '12px', padding: '48px', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
          <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ background: 'linear-gradient(135deg, #0066cc, #00aaff)', borderRadius: '10px', padding: '12px 20px' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '1px' }}>PesaWhiz</span>
            </div>
            <div>
              <h1 style={{ fontSize: '1.6rem', marginBottom: '4px', color: '#1a1a2e' }}>Privacy Policy</h1>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Effective Date: May 6, 2025 &nbsp;|&nbsp; Last Updated: May 6, 2025</p>
            </div>
          </div>

          <p>
            Welcome to <strong>PesaWhiz</strong>, a mobile banking application developed and operated by
            TrevTech Solutions. Your privacy is important to us. This Privacy Policy explains how we collect,
            use, disclose, and protect your personal information when you use the PesaWhiz application and
            related services.
          </p>
          <p>
            By using PesaWhiz, you agree to the terms of this Privacy Policy. If you do not agree, please
            discontinue use of the application.
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid #e8eef5', margin: '28px 0' }} />

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>1. Information We Collect</h2>
          <p>We collect the following categories of information to provide and improve our services:</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li><strong>Personal Identification Information:</strong> Full name, national ID or passport number, date of birth, gender, and profile photo.</li>
            <li><strong>Contact Information:</strong> Phone number, email address, and physical address.</li>
            <li><strong>Financial Information:</strong> Bank account details, mobile money wallet numbers, transaction history, account balances, and linked card information.</li>
            <li><strong>Device Information:</strong> Device model, operating system, unique device identifiers, IP address, and mobile network information.</li>
            <li><strong>Usage Data:</strong> App activity logs, feature interactions, session duration, and crash reports.</li>
            <li><strong>Location Data:</strong> With your consent, we may collect approximate or precise location data to detect fraud and verify transactions.</li>
            <li><strong>Biometric Data:</strong> Fingerprint or facial recognition data used solely for authentication purposes and stored securely on your device.</li>
          </ul>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>2. How We Use Your Information</h2>
          <p>PesaWhiz uses your information to:</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li>Create, verify, and manage your account.</li>
            <li>Process financial transactions and payments securely.</li>
            <li>Comply with Know Your Customer (KYC) and Anti-Money Laundering (AML) regulatory requirements.</li>
            <li>Detect, prevent, and investigate fraudulent or unauthorized activity.</li>
            <li>Provide customer support and respond to inquiries.</li>
            <li>Send transaction notifications, security alerts, and promotional communications (with your consent).</li>
            <li>Improve app performance, user experience, and develop new features.</li>
            <li>Meet legal, regulatory, and audit obligations.</li>
          </ul>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>3. How We Share Your Information</h2>
          <p>We do not sell your personal data. We may share your information with:</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li><strong>Financial Partners:</strong> Banks, mobile money operators, and payment processors required to complete your transactions.</li>
            <li><strong>Regulatory Authorities:</strong> Government agencies, financial regulators, and law enforcement when required by law.</li>
            <li><strong>Service Providers:</strong> Trusted third-party vendors who assist in operating our infrastructure, analytics, and customer support under strict confidentiality agreements.</li>
            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your data may be transferred to the acquiring entity.</li>
          </ul>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>4. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your information, including:
          </p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li>256-bit SSL/TLS encryption for all data in transit.</li>
            <li>AES-256 encryption for data at rest.</li>
            <li>Multi-factor authentication (MFA) and biometric login options.</li>
            <li>Regular security audits and penetration testing.</li>
            <li>Strict role-based access controls for internal staff.</li>
          </ul>
          <p>
            Despite our safeguards, no method of transmission over the internet is 100% secure. We encourage
            you to keep your PIN and login credentials confidential and to report any suspicious activity immediately.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>5. Data Retention</h2>
          <p>
            We retain your personal data for as long as your account is active or as needed to provide services.
            We may also retain and use your information as required by applicable financial regulations, which
            may require retention for up to <strong>7 years</strong> after account closure.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>6. Your Rights</h2>
          <p>Depending on your jurisdiction, you may have the right to:</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li>Access the personal data we hold about you.</li>
            <li>Request correction of inaccurate or incomplete information.</li>
            <li>Request deletion of your data, subject to legal and regulatory retention requirements.</li>
            <li>Withdraw consent for optional data processing (e.g., marketing communications).</li>
            <li>Lodge a complaint with a relevant data protection authority.</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at <strong>privacy@pesawhiz.com</strong>.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>7. Cookies and Tracking Technologies</h2>
          <p>
            The PesaWhiz mobile app does not use browser cookies. We may use in-app analytics SDKs to
            collect anonymized usage data to improve our services. You can opt out of analytics tracking
            in the app settings under <em>Privacy &amp; Data</em>.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>8. Third-Party Links</h2>
          <p>
            PesaWhiz may contain links to third-party websites or services. We are not responsible for the
            privacy practices of those third parties and encourage you to review their privacy policies before
            sharing any information.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>9. Children&apos;s Privacy</h2>
          <p>
            PesaWhiz is not intended for use by individuals under the age of <strong>18</strong>. We do not
            knowingly collect personal information from minors. If you believe a minor has provided us with
            personal data, please contact us immediately and we will delete the information promptly.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our practices or legal
            requirements. We will notify you of significant changes via in-app notification or email at least
            <strong> 14 days</strong> before changes take effect. Your continued use of PesaWhiz after
            the effective date constitutes acceptance of the updated policy.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#0066cc', marginBottom: '12px' }}>11. Contact Us</h2>
          <p>If you have any questions or concerns about this Privacy Policy, please contact us:</p>
          <div style={{ background: '#f0f6ff', borderRadius: '8px', padding: '20px', marginTop: '8px', lineHeight: '2' }}>
            <strong>PesaWhiz — TrevTech Solutions</strong><br />
            Email: <a href="mailto:privacy@pesawhiz.com" style={{ color: '#0066cc' }}>privacy@pesawhiz.com</a><br />
            Phone: +254 700 000 000<br />
            Address: Nairobi, Kenya
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #e8eef5', margin: '32px 0 20px' }} />
          <p style={{ fontSize: '0.85rem', color: '#888', textAlign: 'center', margin: 0 }}>
            © 2025 PesaWhiz — TrevTech Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
