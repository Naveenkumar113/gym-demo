import { Clock, Dumbbell, MapPin, PhoneCall } from 'lucide-react';
import { GYM_CONTACT } from '../data/gymData';

export default function Footer() {
  return (
    <footer className="ip-footer pt-5 pb-4">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-primary-subtle">
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="ip-brand-mark">
                <Dumbbell size={20} />
              </span>
              <span className="font-display fw-bold fs-5 text-dark">
                IRONPULSE FITNESS — <span style={{ color: 'var(--ip-blue)' }}>CHENNAI</span>
              </span>
            </div>
            <p className="text-secondary small mb-3" style={{ maxWidth: 400, lineHeight: 1.65 }}>
              Velachery&apos;s high-energy strength, CrossFit, and personal transformation club.
              Built for busy Chennai professionals seeking measurable results in a crisp, modern
              training space.
            </p>
            <div className="d-inline-flex align-items-center gap-2 small fw-semibold text-primary">
              <Clock size={15} />
              <span>{GYM_CONTACT.timings}</span>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <h4 className="h6 fw-bold mb-3">Quick Links</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <a href="#programs" className="text-decoration-none text-secondary fw-medium">
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#new-year-offer" className="text-decoration-none text-secondary fw-medium">
                  New Year 2027 Offer
                </a>
              </li>
              <li>
                <a href="#facility" className="text-decoration-none text-secondary fw-medium">
                  Facility &amp; Gallery
                </a>
              </li>
              <li>
                <a href="#bmi-check" className="text-decoration-none text-secondary fw-medium">
                  BMI Check &amp; Free Pass
                </a>
              </li>
              <li>
                <a href="#plans" className="text-decoration-none text-secondary fw-medium">
                  Membership Plans
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-4">
            <h4 className="h6 fw-bold mb-3">Visit &amp; Contact</h4>
            <div className="d-flex flex-column gap-2 small text-secondary">
              <div className="d-flex align-items-start gap-2">
                <MapPin size={16} className="text-primary flex-shrink-0 mt-1" />
                <span>{GYM_CONTACT.address}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <PhoneCall size={16} className="text-primary flex-shrink-0" />
                <a
                  href={GYM_CONTACT.telHref}
                  className="text-decoration-none fw-bold text-dark"
                >
                  9344896035 ({GYM_CONTACT.phoneDisplay})
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between pt-3 gap-2 text-center text-md-start">
          <small className="text-secondary">
            &copy; {new Date().getFullYear()} IRONPULSE FITNESS — CHENNAI. All rights reserved.
          </small>
          <small className="fw-semibold text-dark">
            Demo Concept Designed &amp; Developed by Naveen Designs | Contact: 9344896035
          </small>
        </div>
      </div>
    </footer>
  );
}
