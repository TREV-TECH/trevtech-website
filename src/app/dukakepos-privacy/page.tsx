import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | DukaKe POS',
  description: 'Privacy Policy for DukaKe POS — Point of Sale application powering Kenyan businesses.',
};

export default function DukaKePOSPrivacyPolicy() {
  return (
    <section style={{ paddingTop: '150px', paddingBottom: '80px', background: '#f5f9f5', minHeight: '100vh' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', borderRadius: '12px', padding: '48px', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>

          <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ background: 'linear-gradient(135deg, #1a2d5a, #1d3d7a)', borderRadius: '10px', padding: '12px 20px' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '1px' }}>
                Duka<span style={{ color: '#27ae60' }}>Ke</span>
              </span>
            </div>
            <div>
              <h1 style={{ fontSize: '1.6rem', marginBottom: '4px', color: '#1a2d5a' }}>Privacy Policy</h1>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Effective Date: June 16, 2025 &nbsp;|&nbsp; Last Updated: June 16, 2025</p>
            </div>
          </div>

          <p>
            Welcome to <strong>DukaKe POS</strong>, a point-of-sale application developed and operated by
            TrevTech Solutions. Your privacy and the privacy of your customers is important to us. This Privacy
            Policy explains how we collect, use, disclose, and protect personal information when you use the
            DukaKe POS application and related services.
          </p>
          <p>
            By using DukaKe POS, you agree to the terms of this Privacy Policy. If you do not agree, please
            discontinue use of the application.
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid #e8eef5', margin: '28px 0' }} />

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>1. Information We Collect</h2>
          <p>We collect the following categories of information to provide and improve our services:</p>

          <p style={{ fontWeight: 600, marginBottom: '4px' }}>Business &amp; Merchant Information</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li><strong>Business Details:</strong> Business name, business registration number, physical address, and business category.</li>
            <li><strong>Owner/Operator Information:</strong> Full name, national ID or passport number, phone number, and email address.</li>
            <li><strong>Financial Information:</strong> M-Pesa till number, Paybill number, bank account details, and settlement preferences.</li>
          </ul>

          <p style={{ fontWeight: 600, marginBottom: '4px' }}>Transaction &amp; Sales Data</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li><strong>Sales Records:</strong> Itemized sales, transaction amounts, payment methods, timestamps, and receipts.</li>
            <li><strong>Inventory Data:</strong> Product names, SKUs, prices, stock levels, and supplier information you enter into the system.</li>
            <li><strong>Customer Records:</strong> Customer names, phone numbers, and purchase history where provided voluntarily by your customers.</li>
          </ul>

          <p style={{ fontWeight: 600, marginBottom: '4px' }}>Device &amp; Usage Information</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li><strong>Device Information:</strong> Device model, operating system version, unique device identifiers, and mobile network information.</li>
            <li><strong>Usage Data:</strong> App activity logs, feature interactions, session duration, and crash reports.</li>
            <li><strong>Location Data:</strong> With your consent, approximate location to verify business operations and detect fraudulent activity.</li>
          </ul>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>2. How We Use Your Information</h2>
          <p>DukaKe POS uses your information to:</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li>Register, verify, and manage your merchant account.</li>
            <li>Process and record sales transactions and payments.</li>
            <li>Generate sales reports, analytics, and business insights for your use.</li>
            <li>Facilitate M-Pesa and other mobile money payment integrations.</li>
            <li>Send transaction confirmations, receipts, and business alerts.</li>
            <li>Detect, prevent, and investigate fraudulent or unauthorized activity.</li>
            <li>Provide customer support, training resources, and product updates.</li>
            <li>Comply with applicable Kenyan tax and regulatory requirements (e.g., KRA eTIMS integration).</li>
            <li>Improve app performance, stability, and develop new features.</li>
          </ul>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>3. How We Share Your Information</h2>
          <p>We do not sell your personal data or your customers&apos; data. We may share information with:</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li><strong>Payment Partners:</strong> Safaricom (M-Pesa), banks, and payment processors required to complete your transactions.</li>
            <li><strong>Tax Authorities:</strong> Kenya Revenue Authority (KRA) and other regulatory bodies as required by law, including eTIMS fiscal data.</li>
            <li><strong>Service Providers:</strong> Trusted third-party vendors who assist in operating our cloud infrastructure, analytics, and customer support under strict confidentiality agreements.</li>
            <li><strong>Regulatory Authorities:</strong> Government agencies and law enforcement where legally required.</li>
            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, your data may be transferred to the acquiring entity with prior notice.</li>
          </ul>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>4. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your information, including:
          </p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li>256-bit SSL/TLS encryption for all data transmitted between the app and our servers.</li>
            <li>AES-256 encryption for data stored at rest.</li>
            <li>PIN and biometric authentication options for app access.</li>
            <li>Role-based access controls so staff can only access what they need.</li>
            <li>Regular security audits and vulnerability assessments.</li>
            <li>Secure cloud backups to prevent data loss.</li>
          </ul>
          <p>
            Despite our safeguards, no method of transmission over the internet is 100% secure. We encourage
            you to use strong PINs, keep your device secure, and report any suspicious activity immediately.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>5. Data Retention</h2>
          <p>
            We retain your business and transaction data for as long as your account is active or as needed to
            provide services. Sales and financial records may be retained for up to <strong>7 years</strong> after
            account closure to comply with Kenya Revenue Authority (KRA) and other applicable financial
            regulations. You may request deletion of non-mandatory data at any time.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>6. Your Rights</h2>
          <p>As a DukaKe POS user, you have the right to:</p>
          <ul style={{ paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' }}>
            <li>Access the personal and business data we hold about you.</li>
            <li>Request correction of inaccurate or incomplete information.</li>
            <li>Request deletion of your data, subject to legal and regulatory retention requirements.</li>
            <li>Export your sales and transaction data in a portable format.</li>
            <li>Withdraw consent for optional data processing (e.g., marketing communications).</li>
            <li>Lodge a complaint with the Office of the Data Protection Commissioner (ODPC) of Kenya.</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at <strong>privacy@dukakepos.com</strong>.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>7. Customer Data Responsibility</h2>
          <p>
            As a merchant using DukaKe POS, you may collect and store your own customers&apos; information
            (names, phone numbers, purchase history) within the app. You are responsible for obtaining
            appropriate consent from your customers and handling their data in compliance with the Kenya Data
            Protection Act, 2019. TrevTech Solutions acts as a data processor on your behalf for such customer data.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>8. Analytics and Tracking</h2>
          <p>
            The DukaKe POS app does not use browser cookies. We use in-app analytics to collect anonymized
            usage data to improve our services and fix issues. You can opt out of analytics in the app settings
            under <em>Privacy &amp; Data</em>. Crash reports are collected automatically to maintain app stability.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>9. Third-Party Integrations</h2>
          <p>
            DukaKe POS integrates with third-party services such as M-Pesa, KRA eTIMS, and cloud storage
            providers. These services have their own privacy policies. We are not responsible for the privacy
            practices of those third parties and encourage you to review their policies before enabling integrations.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>10. Children&apos;s Privacy</h2>
          <p>
            DukaKe POS is a business application intended for use by adults aged <strong>18 and above</strong>.
            We do not knowingly collect personal information from minors. If you believe a minor has registered
            an account, please contact us immediately and we will delete the information promptly.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>11. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our practices or legal
            requirements. We will notify you of significant changes via in-app notification or email at least
            <strong> 14 days</strong> before changes take effect. Your continued use of DukaKe POS after
            the effective date constitutes acceptance of the updated policy.
          </p>

          <h2 style={{ fontSize: '1.2rem', color: '#1a2d5a', marginBottom: '12px' }}>12. Contact Us</h2>
          <p>If you have any questions or concerns about this Privacy Policy, please contact us:</p>
          <div style={{ background: '#f0f7f0', borderRadius: '8px', padding: '20px', marginTop: '8px', lineHeight: '2' }}>
            <strong>DukaKe POS — TrevTech Solutions</strong><br />
            Email: <a href="mailto:privacy@dukakepos.com" style={{ color: '#1a2d5a' }}>privacy@dukakepos.com</a><br />
            Phone: +254 792 691 810<br />
            Address: Nairobi, Kenya
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #e8eef5', margin: '32px 0 20px' }} />
          <p style={{ fontSize: '0.85rem', color: '#888', textAlign: 'center', margin: 0 }}>
            © 2025 DukaKe POS — TrevTech Solutions. All rights reserved.
          </p>

        </div>
      </div>
    </section>
  );
}
