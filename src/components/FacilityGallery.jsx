import { Camera, CheckCircle2 } from 'lucide-react';
import { FACILITY_GALLERY } from '../data/gymData';
import ScrollReveal3D from './ScrollReveal3D';

export default function FacilityGallery() {
  return (
    <section id="facility" className="section-ice section-pad">
      <div className="container">
        <ScrollReveal3D>
          <div className="row align-items-end justify-content-between mb-5 gy-3">
            <div className="col-lg-7">
              <span className="eyebrow-pill mb-3">
                <Camera size={14} />
                <span>Inside IronPulse Velachery</span>
              </span>
              <h2 className="display-6 fw-bold mb-2">
                Equipment, Coaching &amp;{' '}
                <span className="text-gradient-blue">Member Transformations</span>
              </h2>
              <p className="text-secondary mb-0">
                Explore our brightly lit training bays, heavy iron racks, biomechanical machine
                arena, and dedicated coaching floor.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <div className="d-inline-flex align-items-center gap-2 bg-white px-3 py-2 rounded-pill shadow-sm border">
                <CheckCircle2 size={17} className="text-success" />
                <span className="small fw-semibold">Sanitized Hourly • Valet Parking</span>
              </div>
            </div>
          </div>
        </ScrollReveal3D>

        <div className="row g-4">
          {FACILITY_GALLERY.map((item, idx) => (
            <div className={item.colClass} key={item.id}>
              <ScrollReveal3D delay={idx * 75}>
                <div className="gallery-frame">
                  <img
                    src={item.src}
                    alt={item.alt}
                    style={{ objectPosition: item.objectPosition }}
                    loading="lazy"
                  />
                  <div className="gallery-overlay">
                    <span
                      className="badge rounded-pill align-self-start mb-2 px-3 py-1"
                      style={{
                        background: 'rgba(14, 165, 233, 0.9)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                      }}
                    >
                      {item.tag}
                    </span>
                    <h3 className="h5 fw-bold text-white mb-1">{item.title}</h3>
                    <p className="small text-white-50 mb-0">{item.subtitle}</p>
                  </div>
                </div>
              </ScrollReveal3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
