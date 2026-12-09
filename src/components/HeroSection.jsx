import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Clock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { GYM_CONTACT, GYM_IMAGES } from '../data/gymData';

function getOfferTargetTime() {
  const jan2027 = new Date('2027-01-01T00:00:00+05:30').getTime();
  const now = Date.now();
  if (jan2027 > now) return jan2027;
  // Fallback if viewed after Jan 1, 2027 so the live batch timer stays active
  return now + 10 * 24 * 60 * 60 * 1000;
}

function calcTimeLeft(targetMs) {
  const diff = Math.max(targetMs - Date.now(), 0);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function HeroSection() {
  const targetRef = useRef(getOfferTargetTime());
  const [timeLeft, setTimeLeft] = useState(() => calcTimeLeft(targetRef.current));
  const frameRef = useRef(null);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft(targetRef.current));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 500));
        rafId = null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleStageMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({
      rx: -(py * 10),
      ry: px * 12,
    });
  };

  const resetStage = () => setMouseTilt({ rx: 0, ry: 0 });

  const parallaxOffset = scrollY * 0.06;
  const frameTransform = `perspective(1200px) rotateX(${mouseTilt.rx.toFixed(2)}deg) rotateY(${mouseTilt.ry.toFixed(2)}deg) translate3d(0, ${(-parallaxOffset).toFixed(1)}px, 0)`;

  return (
    <section id="top" className="hero-section py-3 py-lg-5">
      <div className="container">
        <div className="row align-items-center gy-3 gy-lg-5">
          {/* Text & CTA Column (Second on Mobile/Tablet, Left on Desktop) */}
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="eyebrow-pill mb-2 mb-lg-3">
              <Sparkles size={15} />
              <span>Velachery&apos;s Premier Fitness Club • New Year 2027</span>
            </div>

            <h1 className="hero-headline mb-2 mb-lg-3">
              Transform Your Body{' '}
              <span className="text-gradient-blue">This New Year</span> in Chennai
            </h1>

            <p className="lead text-secondary fw-normal mb-3 mb-lg-4 hero-subtext">
              Train at <strong>IRONPULSE FITNESS — CHENNAI</strong> on 100 Feet Road, Velachery.
              World-class strength machines, certified transformation coaches, high-energy CrossFit
              turf, and results built for Chennai&apos;s busiest professionals.
            </p>

            {/* Primary CTAs */}
            <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3 mb-3 mb-lg-4">
              <a
                href="#contact"
                className="btn btn-ip-primary btn-glow-cta d-inline-flex align-items-center gap-2"
              >
                <span>Claim 1-Day Free Trial</span>
                <ArrowRight size={18} />
              </a>

              <a
                href={GYM_CONTACT.telHref}
                className="btn btn-ip-outline d-inline-flex align-items-center gap-2"
              >
                <PhoneCall size={17} />
                <span>Call {GYM_CONTACT.phoneDisplay}</span>
              </a>
            </div>

            {/* Quick Proof Bar */}
            <div className="d-flex flex-wrap gap-3 text-secondary small fw-semibold mb-3 mb-lg-4">
              <span className="d-inline-flex align-items-center gap-1">
                <MapPin size={15} className="text-primary" />
                100 Feet Road, Velachery
              </span>
              <span className="d-inline-flex align-items-center gap-1">
                <Clock size={15} className="text-primary" />
                5:30 AM – 10:30 PM Daily
              </span>
            </div>

            {/* Live New Year 2027 Offer Countdown Bar */}
            <div id="new-year-offer" className="offer-bar-card p-3 p-md-4">
              <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
                <div>
                  <span className="badge rounded-pill text-bg-primary mb-2 px-3 py-1">
                    LIMITED BATCH OFFER
                  </span>
                  <h2 className="h6 fw-bold mb-1">
                    New Year 2027 Fitness Offer — Flat 30% Off + Free Body Assessment
                  </h2>
                  <p className="small text-secondary mb-0">
                    Lock in early-bird Chennai rates before the Jan 2027 batch closes.
                  </p>
                </div>

                <div className="countdown-group d-flex align-items-center gap-2 flex-shrink-0 justify-content-between justify-content-sm-end" aria-label="New Year offer countdown timer">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hrs', value: timeLeft.hours },
                    { label: 'Min', value: timeLeft.minutes },
                    { label: 'Sec', value: timeLeft.seconds },
                  ].map((unit) => (
                    <div className="countdown-box" key={unit.label}>
                      <div className="countdown-val">{unit.value}</div>
                      <div className="countdown-lbl">{unit.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image Column (First on Mobile/Tablet, Right on Desktop) */}
          <div className="col-lg-6 order-1 order-lg-2">
            <div
              className="hero-3d-stage"
              onMouseMove={handleStageMove}
              onMouseLeave={resetStage}
            >
              {/* 3D Framed Image Container */}
              <div
                ref={frameRef}
                className="hero-3d-frame"
                style={{ transform: frameTransform }}
              >
                <div className="hero-img-wrap">
                  <img
                    src={GYM_IMAGES.hero.src}
                    alt={GYM_IMAGES.hero.alt}
                    loading="eager"
                  />

                  {/* Mobile/Tablet Translucent Light-Blue/White Glass Overlay Badge */}
                  <div className="hero-mobile-glass-badge d-lg-none">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                      <div>
                        <div className="hero-glass-offer">
                          NEW YEAR 2027 OFFER • FLAT 30% OFF
                        </div>
                        <div className="hero-glass-sub">
                          100 Feet Road, Velachery • Free Body Assessment
                        </div>
                      </div>
                      <div className="hero-glass-rating">
                        <Star size={14} fill="#f59e0b" color="#f59e0b" />
                        <span>4.9★ Rated in Chennai</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-none d-lg-flex align-items-center justify-content-between px-3 pt-3 pb-2">
                  <div>
                    <div className="fw-bold small text-dark">{GYM_IMAGES.hero.caption}</div>
                    <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                      Air-Conditioned 8,500 Sq. Ft. Arena
                    </div>
                  </div>
                  <span className="badge rounded-pill bg-primary-subtle text-primary fw-bold px-3 py-2">
                    Open 5:30 AM
                  </span>
                </div>
              </div>

              <div className="hero-mobile-badges d-none d-lg-block">
                {/* Floating Badge 1 */}
                <div
                  className="hero-float-badge badge-float-top"
                  style={{
                    transform: `translate3d(0, ${(scrollY * -0.04).toFixed(1)}px, 30px)`,
                  }}
                >
                  <span
                    className="rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{ width: 34, height: 34, background: '#fef3c7', color: '#d97706' }}
                  >
                    <Star size={17} fill="currentColor" />
                  </span>
                  <div>
                    <div className="fw-bold small lh-sm">4.9★ Rated in Chennai</div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                      680+ Velachery Member Reviews
                    </div>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div
                  className="hero-float-badge badge-float-right"
                  style={{
                    transform: `translate3d(0, ${(scrollY * 0.05).toFixed(1)}px, 34px)`,
                  }}
                >
                  <span
                    className="rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{ width: 34, height: 34, background: '#e0f2fe', color: '#0284c7' }}
                  >
                    <ShieldCheck size={17} />
                  </span>
                  <div>
                    <div className="fw-bold small lh-sm">Certified Trainers</div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                      ACE &amp; REPS India Coaches
                    </div>
                  </div>
                </div>

                {/* Floating Badge 3 */}
                <div
                  className="hero-float-badge badge-float-bottom"
                  style={{
                    transform: `translate3d(0, ${(scrollY * -0.025).toFixed(1)}px, 38px)`,
                  }}
                >
                  <span
                    className="rounded-circle d-inline-flex align-items-center justify-content-center"
                    style={{ width: 34, height: 34, background: '#dcfce7', color: '#16a34a' }}
                  >
                    <Award size={17} />
                  </span>
                  <div>
                    <div className="fw-bold small lh-sm">New Year 2027 Batch Open</div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                      Flat 30% Off • Limited Seats
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
