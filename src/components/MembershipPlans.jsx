import { Check, Crown, MessageCircle } from 'lucide-react';
import { MEMBERSHIP_PLANS, buildWhatsAppUrl } from '../data/gymData';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

export default function MembershipPlans() {
  return (
    <section id="plans" className="section-ice section-pad">
      <div className="container">
        <ScrollReveal3D>
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 680 }}>
            <span className="eyebrow-pill mb-3">Transparent Chennai Pricing</span>
            <h2 className="display-6 fw-bold mb-2">
              Choose Your <span className="text-gradient-blue">2027 Transformation</span> Plan
            </h2>
            <p className="text-secondary mb-0">
              No hidden registration fees. Instant activation at 100 Feet Road, Velachery — lock
              in New Year rates directly via WhatsApp.
            </p>
          </div>
        </ScrollReveal3D>

        <div className="row g-4 align-items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const waUrl = buildWhatsAppUrl(
              `Hi IRONPULSE FITNESS — CHENNAI! I want to join the "${plan.tier}" (${plan.price} ${plan.period}). Please share the New Year 2027 onboarding details.`
            );

            return (
              <div className="col-lg-4" key={plan.id}>
                <ScrollReveal3D delay={idx * 100} className="h-100">
                  <TiltCard
                    className={`p-4 p-xl-4 d-flex flex-column ${
                      plan.popular ? 'pricing-card-popular' : ''
                    }`}
                    maxTilt={7}
                    lift={plan.popular ? 12 : 8}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="small fw-bold text-uppercase text-secondary">
                        {plan.savings}
                      </span>
                      {plan.badge && (
                        <span
                          className={`badge rounded-pill px-3 py-2 d-inline-flex align-items-center gap-1 ${
                            plan.popular
                              ? 'text-bg-primary'
                              : 'bg-primary-subtle text-primary'
                          }`}
                        >
                          {plan.popular && <Crown size={13} />}
                          <span>{plan.badge}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="h4 fw-bold mb-2">{plan.tier}</h3>
                    <p className="small text-secondary mb-3">{plan.tagline}</p>

                    <div className="d-flex align-items-baseline gap-2 mb-4 pb-3 border-bottom">
                      <span className="display-5 font-display fw-bold text-dark">
                        {plan.price}
                      </span>
                      <span className="text-secondary fw-semibold">{plan.period}</span>
                    </div>

                    <ul className="list-unstyled d-flex flex-column gap-3 mb-4 flex-grow-1">
                      {plan.features.map((feat) => (
                        <li key={feat} className="d-flex align-items-start gap-2 small">
                          <span
                            className="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 mt-1"
                            style={{
                              width: 20,
                              height: 20,
                              background: plan.popular ? '#0ea5e9' : '#e0f2fe',
                              color: plan.popular ? '#ffffff' : '#0284c7',
                            }}
                          >
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span className="text-dark fw-medium">{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn w-100 py-3 d-inline-flex align-items-center justify-content-center gap-2 ${
                        plan.popular ? 'btn-ip-primary btn-glow-cta' : 'btn-ip-outline'
                      }`}
                    >
                      <MessageCircle size={18} />
                      <span>Join via WhatsApp</span>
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
