import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PartyPopper,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { GYM_CONTACT, GYM_IMAGES, buildWhatsAppUrl } from '../data/gymData';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

const FITNESS_GOALS = [
  'Weight Loss',
  'Muscle Gain',
  'General Fitness',
  'Personal Training',
];

export default function ContactTrialSection({ selectedGoal }) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [goal, setGoal] = useState('Weight Loss');
  const [slot, setSlot] = useState('Morning');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedLead, setSubmittedLead] = useState(null);

  useEffect(() => {
    if (selectedGoal && FITNESS_GOALS.includes(selectedGoal)) {
      setGoal(selectedGoal);
    }
  }, [selectedGoal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsOnly = mobile.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg('');

    const whatsappText =
      `🔥 *NEW FREE TRIAL LEAD — IRONPULSE FITNESS CHENNAI* 🔥\n\n` +
      `• *Name:* ${trimmedName}\n` +
      `• *Mobile:* ${mobile.trim()}\n` +
      `• *Fitness Goal:* ${goal}\n` +
      `• *Preferred Slot:* ${slot}\n` +
      `• *Offer:* New Year 2027 Flat 30% Off + 1-Day Free Trial\n\n` +
      `Looking forward to visiting 100 Feet Road, Velachery!`;

    const waLink = buildWhatsAppUrl(whatsappText);

    setSubmittedLead({
      name: trimmedName,
      mobile: mobile.trim(),
      goal,
      slot,
      waLink,
    });

    window.open(waLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="section-white section-pad">
      <div className="container">
        <div className="row g-5 align-items-stretch">
          {/* Left Column: Velachery Location & Direct Contact */}
          <div className="col-lg-5 d-flex flex-column">
            <ScrollReveal3D className="h-100 d-flex flex-column">
              <span className="eyebrow-pill align-self-start mb-3">
                <MapPin size={14} />
                <span>Visit Velachery Flagship</span>
              </span>
              <h2 className="display-6 fw-bold mb-2">
                Book Your <span className="text-gradient-blue">Free Trial</span> Today
              </h2>
              <p className="text-secondary mb-4">
                Walk in for a complimentary body assessment or reserve your trial slot online and
                connect instantly with our Velachery front desk on WhatsApp.
              </p>

              <div className="d-flex flex-column gap-3 mb-4">
                <div
                  className="p-3 rounded-4 border d-flex align-items-start gap-3"
                  style={{ background: 'var(--ip-ice)' }}
                >
                  <span className="ip-brand-mark flex-shrink-0">
                    <MapPin size={19} />
                  </span>
                  <div>
                    <div className="fw-bold text-dark">Velachery Studio Address</div>
                    <div className="small text-secondary">{GYM_CONTACT.address}</div>
                  </div>
                </div>

                <div
                  className="p-3 rounded-4 border d-flex align-items-start gap-3"
                  style={{ background: 'var(--ip-ice)' }}
                >
                  <span className="ip-brand-mark flex-shrink-0">
                    <Clock size={19} />
                  </span>
                  <div>
                    <div className="fw-bold text-dark">Gym Timings</div>
                    <div className="small text-secondary">{GYM_CONTACT.timings}</div>
                  </div>
                </div>

                <a
                  href={GYM_CONTACT.telHref}
                  className="p-3 rounded-4 border d-flex align-items-center justify-content-between text-decoration-none"
                  style={{ background: '#ffffff', boxShadow: 'var(--ip-shadow-soft)' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <span className="ip-brand-mark flex-shrink-0">
                      <PhoneCall size={19} />
                    </span>
                    <div>
                      <div className="small fw-semibold text-secondary">Click-to-Call Desk</div>
                      <div className="fw-bold fs-5 text-dark">{GYM_CONTACT.phoneDisplay}</div>
                    </div>
                  </div>
                  <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 fw-bold">
                    Call Now
                  </span>
                </a>
              </div>

              {/* Member Highlight Card */}
              <div className="mt-auto rounded-4 overflow-hidden border position-relative" style={{ height: 190 }}>
                <img
                  src={GYM_IMAGES.transformation.src}
                  alt={GYM_IMAGES.transformation.alt}
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
                  loading="lazy"
                />
                <div className="gallery-overlay p-3">
                  <div className="small fw-bold text-info">90-DAY COACHING RESULTS</div>
                  <div className="fw-bold text-white">
                    Free Body Composition Scan Included with Trial
                  </div>
                </div>
              </div>
            </ScrollReveal3D>
          </div>

          {/* Right Column: Lead Capture Form / Celebratory Confirmation */}
          <div className="col-lg-7">
            <ScrollReveal3D delay={120} className="h-100">
              <TiltCard className="p-4 p-md-5 d-flex flex-column justify-content-center" maxTilt={4} lift={4}>
                {!submittedLead ? (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
                      <div>
                        <h3 className="h4 fw-bold mb-1">1-Day Free Trial &amp; Offer Enquiry</h3>
                        <p className="small text-secondary mb-0">
                          Instant confirmation sent straight to WhatsApp ({GYM_CONTACT.phoneDisplay})
                        </p>
                      </div>
                      <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2 fw-semibold d-inline-flex align-items-center gap-1">
                        <ShieldCheck size={14} />
                        <span>Zero Spam</span>
                      </span>
                    </div>

                    {errorMsg && (
                      <div className="alert alert-danger py-2 px-3 rounded-3 small fw-semibold" role="alert">
                        {errorMsg}
                      </div>
                    )}

                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="lead-name" className="form-label fw-semibold small">
                          Full Name *
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          className="form-control ip-input"
                          placeholder="e.g., Arjun Karthik"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="lead-mobile" className="form-label fw-semibold small">
                          Mobile Number *
                        </label>
                        <input
                          id="lead-mobile"
                          type="tel"
                          className="form-control ip-input"
                          placeholder="e.g., 98400 12345"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label htmlFor="lead-goal" className="form-label fw-semibold small">
                          Fitness Goal
                        </label>
                        <select
                          id="lead-goal"
                          className="form-select ip-input"
                          value={goal}
                          onChange={(e) => setGoal(e.target.value)}
                        >
                          {FITNESS_GOALS.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-12">
                        <span className="form-label fw-semibold small d-block mb-2">
                          Preferred Slot
                        </span>
                        <div className="row g-2">
                          {['Morning', 'Evening'].map((slotOption, idx) => {
                            const active = slot === slotOption;
                            return (
                              <div className="col-6" key={slotOption}>
                                <button
                                  type="button"
                                  onClick={() => setSlot(slotOption)}
                                  className={`w-100 btn py-3 rounded-4 fw-bold text-start px-3 border ${
                                    active
                                      ? 'btn-ip-primary'
                                      : 'bg-light text-dark border-primary-subtle'
                                  }`}
                                >
                                  <div className="small lh-sm">{slotOption} Batch</div>
                                  <div
                                    style={{
                                      fontSize: '0.72rem',
                                      opacity: active ? 0.9 : 0.65,
                                    }}
                                  >
                                    {idx === 0 ? '5:30 AM – 11:00 AM' : '4:30 PM – 10:30 PM'}
                                  </div>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="col-12 mt-4">
                        <button
                          type="submit"
                          className="btn btn-ip-primary btn-glow-cta w-100 py-3 d-inline-flex align-items-center justify-content-center gap-2 fs-6"
                        >
                          <Send size={18} />
                          <span>Confirm Free Trial &amp; Open WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-4">
                    <div
                      className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: 74,
                        height: 74,
                        background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
                        color: '#16a34a',
                      }}
                    >
                      <PartyPopper size={34} />
                    </div>

                    <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2 fw-bold mb-2 d-inline-flex align-items-center gap-1">
                      <CheckCircle2 size={14} />
                      <span>Trial Pass Reserved!</span>
                    </span>

                    <h3 className="h3 fw-bold mb-2">
                      Welcome to IRONPULSE, {submittedLead.name}!
                    </h3>
                    <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: 460 }}>
                      Your <strong>{submittedLead.goal}</strong> trial pass for the{' '}
                      <strong>{submittedLead.slot}</strong> slot is ready and WhatsApp has been
                      opened with your lead details.
                    </p>

                    <div
                      className="p-3 rounded-4 text-start mb-4 mx-auto"
                      style={{
                        maxWidth: 460,
                        background: 'var(--ip-ice)',
                        border: '1px solid var(--ip-border)',
                      }}
                    >
                      <div className="small text-secondary">
                        <strong>Name:</strong> {submittedLead.name}
                      </div>
                      <div className="small text-secondary">
                        <strong>Mobile:</strong> {submittedLead.mobile}
                      </div>
                      <div className="small text-secondary">
                        <strong>Goal:</strong> {submittedLead.goal} •{' '}
                        <strong>Slot:</strong> {submittedLead.slot}
                      </div>
                    </div>

                    <div className="d-flex flex-wrap justify-content-center gap-3">
                      <a
                        href={submittedLead.waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ip-primary d-inline-flex align-items-center gap-2"
                      >
                        <MessageCircle size={18} />
                        <span>Open WhatsApp Again</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedLead(null)}
                        className="btn btn-ip-outline"
                      >
                        Edit / Submit Another
                      </button>
                    </div>
                  </div>
                )}
              </TiltCard>
            </ScrollReveal3D>
          </div>
        </div>
      </div>
    </section>
  );
}
