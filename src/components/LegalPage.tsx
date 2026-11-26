import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';

const h2: CSSProperties = { fontSize: '1.2rem', color: '#0D2045', margin: '28px 0 12px' };
const list: CSSProperties = { paddingLeft: '20px', marginBottom: '16px', lineHeight: '1.9' };

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return <h2 id={id} style={{ ...h2, scrollMarginTop: '140px' }}>{children}</h2>;
}

export function List({ children }: { children: ReactNode }) {
  return <ul style={list}>{children}</ul>;
}

export function ContactBox() {
  return (
    <div style={{ background: '#f0f7f2', borderRadius: '8px', padding: '20px', marginTop: '8px', lineHeight: '2' }}>
      <strong>PesaWhiz — TrevTech Solutions</strong><br />
      Email: <a href="mailto:support@trevtech.co.ke" style={{ color: '#1f8a3e' }}>support@trevtech.co.ke</a><br />
      Phone / WhatsApp: <a href="tel:+254792691810" style={{ color: '#1f8a3e' }}>+254 792 691 810</a><br />
      Address: Nairobi, Kenya
    </div>
  );
}

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <section style={{ paddingTop: '150px', paddingBottom: '80px', background: '#f5f9ff', minHeight: '100vh' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', borderRadius: '12px', padding: 'clamp(24px, 5vw, 48px)', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
          <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ background: 'linear-gradient(135deg, #0D2045, #2DA44E)', borderRadius: '10px', padding: '12px 20px' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '1px' }}>PesaWhiz</span>
            </div>
            <div>
              <h1 style={{ fontSize: '1.6rem', marginBottom: '4px', color: '#1a1a2e' }}>{title}</h1>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Last updated: {updated}</p>
            </div>
          </div>

          {children}

          <hr style={{ border: 'none', borderTop: '1px solid #e8eef5', margin: '32px 0 20px' }} />
          <p style={{ fontSize: '0.85rem', color: '#888', textAlign: 'center', margin: 0 }}>
            <Link href="/pesawhiz-privacy" style={{ color: '#888' }}>Privacy Policy</Link>
            {' · '}
            <Link href="/pesawhiz-terms" style={{ color: '#888' }}>Terms and Conditions</Link>
            <br />© {new Date().getFullYear()} PesaWhiz — TrevTech Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
