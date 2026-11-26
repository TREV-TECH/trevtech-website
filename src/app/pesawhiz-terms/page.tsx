import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { ContactBox, H2, List } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms and Conditions | PesaWhiz',
  description: 'Terms and Conditions for using the PesaWhiz SACCO mobile banking app.',
};

export default function PesaWhizTerms() {
  return (
    <LegalPage title="Terms and Conditions" updated="November 26, 2026">
      <p>
        These Terms and Conditions (&quot;Terms&quot;) govern your use of the <strong>PesaWhiz</strong> mobile
        app, developed and operated by <strong>TrevTech Solutions</strong> (&quot;we&quot;, &quot;us&quot;) on
        behalf of partner Savings and Credit Co-operative Societies (&quot;your SACCO&quot;). By registering for
        or using PesaWhiz you agree to these Terms. If you do not agree, do not use the app.
      </p>
      <p>
        These Terms apply in addition to your SACCO&apos;s by-laws, membership terms and loan agreements. If
        there is a conflict about your account, savings or loans, your SACCO&apos;s by-laws and agreements prevail.
      </p>

      <H2>1. Eligibility</H2>
      <List>
        <li>You must be at least 18 years old and a member, or an applicant for membership, of a partner SACCO.</li>
        <li>You must give accurate, complete and current information during registration and keep it up to date.</li>
        <li>Your account is activated only after your SACCO has verified your identity (KYC).</li>
      </List>

      <H2>2. Your Account and Security</H2>
      <List>
        <li>You are responsible for keeping your PIN, one-time passwords (OTPs) and registered phone secure. Never share them with anyone, including people claiming to work for us or your SACCO.</li>
        <li>Transactions made with your correct PIN and OTP on your registered device are treated as authorised by you.</li>
        <li>If your phone is lost or stolen, or you suspect someone knows your PIN, contact us or your SACCO immediately so we can block access. You are not liable for transactions made after you report it.</li>
        <li>Your account may be locked after repeated wrong PIN attempts. You can reset your PIN using your security questions.</li>
      </List>

      <H2>3. Services</H2>
      <p>Through PesaWhiz you can, depending on what your SACCO offers:</p>
      <List>
        <li>view savings and loan balances and download statements;</li>
        <li>deposit and withdraw through M-Pesa;</li>
        <li>transfer money between your accounts and to other members;</li>
        <li>apply for loans and make loan repayments;</li>
        <li>pay bills and buy airtime.</li>
      </List>
      <p>We may add, change or withdraw features at any time.</p>

      <H2>4. Transactions</H2>
      <List>
        <li>Check the recipient, account and amount before confirming. Once confirmed, a transaction may not be reversible.</li>
        <li>Transactions are subject to your available balance and to daily and per-transaction limits set by your SACCO and payment partners.</li>
        <li>M-Pesa, bill and airtime payments are also subject to the terms of the relevant provider. Processing times may depend on those providers.</li>
        <li>If a transaction fails or you believe it is wrong, report it within 30 days. We and your SACCO will investigate and correct genuine errors.</li>
      </List>

      <H2>5. Charges</H2>
      <p>
        Transaction fees, if any, are set by your SACCO and its payment partners and are shown in the app before
        you confirm a transaction. Your mobile network operator may charge for data used by the app.
      </p>

      <H2>6. Loans</H2>
      <List>
        <li>Loans are offered and approved by your SACCO, not by TrevTech Solutions. Approval depends on your SACCO&apos;s credit policy, your savings and your repayment history.</li>
        <li>Before you accept a loan, the app or your SACCO will show you the amount, interest rate, fees, repayment period and total amount repayable.</li>
        <li>Each loan is governed by the loan agreement and by-laws of your SACCO, including any terms on guarantors, late payment and recovery.</li>
      </List>

      <H2>7. Acceptable Use</H2>
      <p>You agree not to:</p>
      <List>
        <li>use PesaWhiz for fraud, money laundering, terrorism financing or any unlawful purpose;</li>
        <li>use another person&apos;s account or identity;</li>
        <li>attempt to reverse-engineer, interfere with or gain unauthorised access to the app or our systems.</li>
      </List>

      <H2>8. Suspension and Termination</H2>
      <p>
        We or your SACCO may suspend or close your access to PesaWhiz if you breach these Terms, if we suspect
        fraud or unauthorised use, if required by law, or if your SACCO membership ends. You may stop using the app
        at any time and may request deletion of your app account as described in our{' '}
        <Link href="/pesawhiz-privacy#delete-account" style={{ color: '#1f8a3e' }}>Privacy Policy</Link>.
      </p>

      <H2>9. Availability</H2>
      <p>
        We aim to keep PesaWhiz available at all times but do not guarantee uninterrupted service. The app may be
        unavailable during maintenance or because of network, M-Pesa or other third-party outages.
      </p>

      <H2>10. Limitation of Liability</H2>
      <p>
        To the extent permitted by law, we are not liable for losses caused by: your failure to keep your PIN, OTP or
        device secure; incorrect details you enter; outages of mobile networks, M-Pesa or other third-party services;
        or events beyond our reasonable control. Nothing in these Terms limits any right you have under the Consumer
        Protection Act, 2012 or other Kenyan law that cannot be excluded.
      </p>

      <H2>11. Privacy</H2>
      <p>
        Our use of your personal data is described in the{' '}
        <Link href="/pesawhiz-privacy" style={{ color: '#1f8a3e' }}>PesaWhiz Privacy Policy</Link>.
      </p>

      <H2>12. Changes to These Terms</H2>
      <p>
        We may update these Terms from time to time. We will notify you in the app before significant changes take
        effect. Continuing to use PesaWhiz after that means you accept the updated Terms.
      </p>

      <H2>13. Complaints and Governing Law</H2>
      <p>
        If you have a complaint, contact us first using the details below, or contact your SACCO directly. We will
        respond within 14 days. These Terms are governed by the laws of Kenya, and any dispute that cannot be resolved
        amicably will be handled by the courts of Kenya.
      </p>

      <H2>14. Contact Us</H2>
      <ContactBox />
    </LegalPage>
  );
}
