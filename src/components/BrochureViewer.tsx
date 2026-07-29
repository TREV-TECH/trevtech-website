'use client';

import { useEffect, useRef, useState } from 'react';
import './BrochureViewer.css';

const OUTSIDE_IMAGE = '/assets/brochure/brochure-outside.jpg';
const INSIDE_IMAGE = '/assets/brochure/brochure-inside.jpg';
const PDF_URL = '/assets/brochure/trevtech-brochure.pdf';

const OUTSIDE_LABELS = [
  'Panel: Transform Your Business — how TrevTech partners with you',
  'Panel: Contact Us — email, website and phone details',
  'Front cover: Empowering East Africa\'s Digital Future',
];

const INSIDE_LABELS = [
  'Panel: About the Company',
  'Panel: Our Core Services',
  'Panel: Why Choose Us and key benefits',
];

export default function BrochureViewer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pendingTimeouts = timeouts.current;
    return () => {
      pendingTimeouts.forEach(clearTimeout);
    };
  }, []);

  const handleToggleOpen = () => {
    if (isFlipping) return;
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) setIsFlipped(false);
      return next;
    });
  };

  const handleFlip = () => {
    if (!isOpen || isFlipping) return;
    setIsFlipping(true);
    const t1 = setTimeout(() => setIsFlipped((f) => !f), 300);
    const t2 = setTimeout(() => setIsFlipping(false), 600);
    timeouts.current.push(t1, t2);
  };

  const currentImage = isFlipped ? INSIDE_IMAGE : OUTSIDE_IMAGE;
  const currentLabels = isFlipped ? INSIDE_LABELS : OUTSIDE_LABELS;

  return (
    <div className="brochure-widget">
      <div className={`brochure-stage ${isOpen ? 'is-open' : 'is-closed'}`}>
        <div className={`brochure-flat ${isFlipping ? 'is-flipping' : ''}`}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`brochure-panel panel-${i}`}
              style={{
                backgroundImage: `url(${currentImage})`,
                backgroundPositionX: `${i * 50}%`,
              }}
              role="img"
              aria-label={currentLabels[i]}
            />
          ))}
        </div>

        {!isOpen && (
          <button
            type="button"
            className="brochure-open-btn"
            onClick={handleToggleOpen}
          >
            <span className="brochure-open-ring" aria-hidden="true" />
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="white" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
              <path d="M12 5.5C10 4 6.8 3.3 3.5 4v14c3.3-.7 6.5 0 8.5 1.5 2-1.5 5.2-2.2 8.5-1.5V4c-3.3-.7-6.5 0-8.5 1.5z" />
              <path d="M12 5.5v14" />
            </svg>
            Open Brochure
          </button>
        )}
      </div>

      <div className="brochure-controls">
        {isOpen && (
          <>
            <button
              type="button"
              className="btn btn-outline brochure-btn"
              onClick={handleFlip}
              disabled={isFlipping}
            >
              {isFlipped ? '‹ Outside Cover' : 'Turn Page ›'}
            </button>
            <button
              type="button"
              className="btn btn-outline brochure-btn"
              onClick={handleToggleOpen}
            >
              Close Brochure
            </button>
          </>
        )}
        <a className="btn brochure-btn brochure-btn-download" href={PDF_URL} download>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="16" height="16" fill="white">
            <path d="M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H346.5l-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352H64zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"/>
          </svg>
          Download PDF
        </a>
      </div>
    </div>
  );
}
