import {
  ArrowUpRight,
  Dumbbell,
  Flame,
  HeartPulse,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { TRAINING_PROGRAMS } from '../data/gymData';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

const ICON_MAP = {
  Dumbbell,
  Flame,
  HeartPulse,
  Trophy,
  Sparkles,
};

export default function ProgramsSection({ onSelectGoal }) {
  return (
    <section id="programs" className="section-white section-pad">
      <div className="container">
        <ScrollReveal3D>
          <div className="row align-items-end justify-content-between mb-5 gy-3">
            <div className="col-lg-7">
              <span className="eyebrow-pill mb-3">Training Zones &amp; Amenities</span>
              <h2 className="display-6 fw-bold mb-2">
                5 Purpose-Built Zones for{' '}
                <span className="text-gradient-blue">Real Results</span>
              </h2>
              <p className="text-secondary mb-0">
                Every square foot at our Velachery studio is engineered for progressive strength,
                metabolic conditioning, and spotless post-workout recovery.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a href="#contact" className="btn btn-ip-outline">
                Book a Guided Gym Tour
              </a>
            </div>
          </div>
        </ScrollReveal3D>

        <div className="row g-4 justify-content-center">
          {TRAINING_PROGRAMS.map((program, idx) => {
            const IconComp = ICON_MAP[program.icon] || Dumbbell;
            const colClass = idx < 3 ? 'col-lg-4 col-md-6' : 'col-lg-6 col-md-6';

            return (
              <div className={colClass} key={program.id}>
                <ScrollReveal3D delay={idx * 85} className="h-100">
                  <TiltCard className="p-3 p-xl-4 d-flex flex-column">
                    <div className="card-img-frame mb-3">
                      <img
                        src={program.image}
                        alt={program.imageAlt}
                        style={{ objectPosition: program.objectPosition }}
                        loading="lazy"
                      />
                    </div>

                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="badge rounded-pill bg-primary-subtle text-primary fw-semibold px-3 py-2">
                        {program.badge}
                      </span>
                      <span
                        className="rounded-3 d-inline-flex align-items-center justify-content-center"
                        style={{
                          width: 38,
                          height: 38,
                          background: 'var(--ip-ice)',
                          color: 'var(--ip-blue)',
                        }}
                      >
                        <IconComp size={19} />
                      </span>
                    </div>

                    <h3 className="h5 fw-bold mb-2">{program.title}</h3>
                    <p className="text-secondary small mb-3 flex-grow-1" style={{ lineHeight: 1.6 }}>
                      {program.description}
                    </p>

                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {program.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="small fw-semibold px-2 py-1 rounded-2"
                          style={{
                            background: 'var(--ip-ice)',
                            color: 'var(--ip-blue-dark)',
                            fontSize: '0.75rem',
                          }}
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      onClick={() => {
                        if (onSelectGoal) {
                          if (program.id === 'strength') onSelectGoal('Muscle Gain');
                          else if (program.id === 'coaching') onSelectGoal('Personal Training');
                          else if (program.id === 'cardio' || program.id === 'crossfit')
                            onSelectGoal('Weight Loss');
                          else onSelectGoal('General Fitness');
                        }
                      }}
                      className="text-decoration-none fw-bold small d-inline-flex align-items-center gap-1 mt-auto"
                      style={{ color: 'var(--ip-blue)' }}
                    >
                      <span>Experience in 1-Day Trial</span>
                      <ArrowUpRight size={16} />
                    </a>
                  </TiltCard>
                </ScrollReveal3D>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
