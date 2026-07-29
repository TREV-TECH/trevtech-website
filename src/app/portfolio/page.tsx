import Link from 'next/link';
import Image from 'next/image';

const PROJECTS = [
  {
    title: 'BidhaaBora',
    description:
      "A multi-vendor e-commerce marketplace connecting shoppers with trusted vendors across Africa — electronics, fashion, home goods, and more.",
    platforms: ['Web', 'Android'],
    url: 'https://www.bidhaabora.com/',
    image: '/assets/images/portfolio-bidhaabora.jpg',
    alt: 'BidhaaBora online marketplace homepage',
  },
  {
    title: 'AfriStays',
    description:
      'A vacation rental booking platform for Africa with verified listings, instant booking, and secure payments for travelers and hosts.',
    platforms: ['Web', 'Android'],
    url: 'https://www.afristays.com/',
    image: '/assets/images/portfolio-afristays.jpg',
    alt: 'AfriStays vacation rental booking platform homepage',
  },
  {
    title: 'DukaKe POS',
    description:
      'A smart point-of-sale system for Kenyan businesses — M-Pesa payments, real-time inventory, and cloud-synced sales reporting.',
    platforms: ['Web', 'Android'],
    url: 'https://www.dukake.com',
    image: '/assets/images/dukake-banner.jpg',
    alt: 'DukaKe point-of-sale dashboard and hardware',
  },
  {
    title: 'Mozini',
    description:
      'An online gift shop delivering curated watches, jewelry, flowers, and personalized gifts across Kenya with nationwide delivery.',
    platforms: ['Web'],
    url: 'https://www.mozini.co.ke/',
    image: '/assets/images/portfolio-mozini.jpg',
    alt: 'Mozini online gift shop homepage',
  },
];

export default function Portfolio() {
  return (
    <>
      {/* Hero Banner */}
      <section className="page-hero">
        <div className="container">
          <h1>Our Portfolio</h1>
          <p>Explore our successful projects delivered using agile methodology</p>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio" id="portfolio">
        <div className="container">
          <h2 style={{ textAlign: 'center' }}>Featured Projects</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            Real products we&apos;ve built and continue to run for businesses
            across Kenya and East Africa.
          </p>

          <div className="portfolio-grid" style={{ marginTop: '40px' }}>
            {PROJECTS.map((project) => (
              <div className="portfolio-item" key={project.title}>
                <div className="portfolio-item-image">
                  <Image src={project.image} alt={project.alt} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className="portfolio-overlay">
                  <div className="portfolio-platforms">
                    {project.platforms.map((platform) => (
                      <span className="platform-badge" key={platform}>{platform}</span>
                    ))}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <Link href={project.url} target="_blank" rel="noopener noreferrer" className="btn">
                    Visit Site
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="case-study">
        <div className="container">
          <h2 style={{ textAlign: 'center' }}>Case Study: Ustawi Organics</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            How we helped an organic food company increase online sales by 150% with a custom e-commerce solution.
          </p>

          <div className="case-study-content">
            <div className="case-study-challenge">
              <h3>The Challenge</h3>
              <p>Ustawi Organics needed a modern e-commerce platform to reach customers across Kenya. Their existing website was outdated, slow, and lacked mobile optimization.</p>
              <ul>
                <li>No mobile-friendly design</li>
                <li>Limited payment options</li>
                <li>Poor inventory management</li>
                <li>No customer analytics</li>
              </ul>
            </div>

            <div className="case-study-solution">
              <h3>Our Solution</h3>
              <p>Using agile methodology, we delivered a complete e-commerce transformation in 8 weeks with bi-weekly sprints.</p>
              <ul>
                <li>Responsive React-based frontend</li>
                <li>M-Pesa & card payment integration</li>
                <li>Real-time inventory system</li>
                <li>Customer analytics dashboard</li>
              </ul>
            </div>

            <div className="case-study-results">
              <h3>The Results</h3>
              <div className="result-stats">
                <div className="result-stat">
                  <span>150%</span>
                  <p>Increase in Sales</p>
                </div>
                <div className="result-stat">
                  <span>3x</span>
                  <p>Mobile Traffic</p>
                </div>
                <div className="result-stat">
                  <span>40%</span>
                  <p>Faster Load Time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="industries">
        <div className="container">
          <h2 style={{ textAlign: 'center' }}>Industries We Serve</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            We have experience delivering solutions across diverse industries.
          </p>

          <div className="industries-grid">
            <div className="industry-item">
              <div className="industry-icon">💰</div>
              <h4>Finance & Banking</h4>
            </div>
            <div className="industry-item">
              <div className="industry-icon">🏥</div>
              <h4>Healthcare</h4>
            </div>
            <div className="industry-item">
              <div className="industry-icon">🛒</div>
              <h4>E-commerce & Retail</h4>
            </div>
            <div className="industry-item">
              <div className="industry-icon">🚚</div>
              <h4>Logistics</h4>
            </div>
            <div className="industry-item">
              <div className="industry-icon">🎓</div>
              <h4>Education</h4>
            </div>
            <div className="industry-item">
              <div className="industry-icon">🏨</div>
              <h4>Hospitality</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Have a Project in Mind?</h2>
            <p>Let&apos;s discuss how we can help bring your vision to life.</p>
            <div className="cta-buttons">
              <Link href="/contact" className="btn">Start Your Project</Link>
              <Link href="/services" className="btn btn-outline">View Services</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
