import { useMemo, useState } from 'react';
import { Activity, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/gymData';
import ScrollReveal3D from './ScrollReveal3D';
import TiltCard from './TiltCard';

function evaluateBmi(bmi) {
  if (bmi < 18.5) {
    return {
      status: 'Underweight',
      badgeBg: '#e0f2fe',
      badgeColor: '#0369a1',
      goal: 'Muscle Gain',
      planTitle: 'Lean Mass & Hypertrophy Accelerator',
      planDesc:
        '4-day compound lifting split + high-protein calorie surplus guide designed to build dense lean muscle safely.',
      thumbPercent: Math.max(8, (bmi / 35) * 100),
    };
  }
  if (bmi < 25) {
    return {
      status: 'Fit',
      badgeBg: '#dcfce7',
      badgeColor: '#15803d',
      goal: 'General Fitness',
      planTitle: 'Athletic Recomposition & CrossFit Conditioning',
      planDesc:
        'Balanced push-pull strength + 2 weekly functional CrossFit sessions to sharpen definition and VO2 max.',
      thumbPercent: Math.min(58, Math.max(30, (bmi / 35) * 100)),
    };
  }
  return {
    status: 'Overweight',
    badgeBg: '#fef3c7',
    badgeColor: '#b45309',
    goal: 'Weight Loss',
    planTitle: 'Metabolic Fat-Burn & Strength Transformation',
    planDesc:
      'Joint-friendly strength circuits paired with heart-rate HIIT and sustainable South-Indian macro coaching.',
    thumbPercent: Math.min(94, Math.max(64, (bmi / 38) * 100)),
  };
}

export default function BmiTrialSection({ onClaimTrial }) {
  const [heightCm, setHeightCm] = useState(172);
  const [weightKg, setWeightKg] = useState(72);
  const [claimed, setClaimed] = useState(false);

  const bmiResult = useMemo(() => {
    const hMeters = Math.max(Number(heightCm) || 120, 100) / 100;
    const w = Math.max(Number(weightKg) || 35, 25);
    const bmi = w / (hMeters * hMeters);
    const rounded = Number(bmi.toFixed(1));
    return {
      bmi: rounded,
      ...evaluateBmi(rounded),
    };
  }, [heightCm, weightKg]);

  const handleClaimPass = () => {
    setClaimed(true);
    if (onClaimTrial) {
      onClaimTrial(bmiResult.goal);
    }
    const msg =
      `Hi IRONPULSE FITNESS CHENNAI! I checked my BMI on your website:\n` +
      `• Height: ${heightCm} cm\n` +
      `• Weight: ${weightKg} kg\n` +
      `• BMI: ${bmiResult.bmi} (${bmiResult.status})\n` +
      `• Recommended Plan: ${bmiResult.planTitle}\n\n` +
      `Please activate my 1-Day Free Trial Pass at 100 Feet Road, Velachery!`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="bmi-check" className="section-white section-pad">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Side: Calculator Inputs */}
          <div className="col-lg-6">
            <ScrollReveal3D>
              <span className="eyebrow-pill mb-3">
                <Activity size={15} />
                <span>Interactive Health Check</span>
              </span>
              <h2 className="display-6 fw-bold mb-2">
                Check Your BMI &amp; Unlock a{' '}
                <span className="text-gradient-blue">1-Day Free Trial Pass</span>
              </h2>
              <p className="text-secondary mb-4">
                Slide or enter your height and weight to get an instant fitness assessment, a
                tailored Chennai workout roadmap, and a complimentary day pass.
              </p>

              <div className="p-4 rounded-4 border bg-light-subtle" style={{ background: '#f8fcff' }}>
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label htmlFor="bmi-height" className="fw-bold small text-uppercase text-secondary">
                      Height (cm)
                    </label>
                    <span className="fw-bold text-primary fs-5">{heightCm} cm</span>
                  </div>
                  <div className="row g-2 align-items-center">
                    <div className="col-8">
                      <input
                        id="bmi-height"
                        type="range"
                        className="form-range"
                        min={130}
                        max={215}
                        value={heightCm}
                        onChange={(e) => {
                          setHeightCm(Number(e.target.value));
                          setClaimed(false);
                        }}
                      />
                    </div>
                    <div className="col-4">
                      <input
                        type="number"
                        aria-label="Height in centimeters"
                        className="form-control ip-input text-center"
                        min={100}
                        max={230}
                        value={heightCm}
                        onChange={(e) => {
                          setHeightCm(Number(e.target.value));
                          setClaimed(false);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <label htmlFor="bmi-weight" className="fw-bold small text-uppercase text-secondary">
                      Weight (kg)
                    </label>
                    <span className="fw-bold text-primary fs-5">{weightKg} kg</span>
                  </div>
                  <div className="row g-2 align-items-center">
                    <div className="col-8">
                      <input
                        id="bmi-weight"
                        type="range"
                        className="form-range"
                        min={35}
                        max={160}
                        value={weightKg}
                        onChange={(e) => {
                          setWeightKg(Number(e.target.value));
                          setClaimed(false);
                        }}
                      />
                    </div>
                    <div className="col-4">
                      <input
                        type="number"
                        aria-label="Weight in kilograms"
                        className="form-control ip-input text-center"
                        min={30}
                        max={200}
                        value={weightKg}
                        onChange={(e) => {
                          setWeightKg(Number(e.target.value));
                          setClaimed(false);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal3D>
          </div>

          {/* Right Side: Live Result 3D Card */}
          <div className="col-lg-6">
            <ScrollReveal3D delay={120}>
              <TiltCard className="p-4 p-md-5" maxTilt={6} lift={6}>
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                  <div>
                    <div className="small text-uppercase fw-bold text-secondary">
                      Your Live BMI Score
                    </div>
                    <div className="display-4 font-display fw-bold text-dark lh-1 mt-1">
                      {bmiResult.bmi}
                    </div>
                  </div>

                  <span
                    className="px-3 py-2 rounded-pill fw-bold"
                    style={{
                      backgroundColor: bmiResult.badgeBg,
                      color: bmiResult.badgeColor,
                      fontSize: '0.95rem',
                    }}
                  >
                    {bmiResult.status}
                  </span>
                </div>

                {/* Visual BMI Gauge */}
                <div className="my-4">
                  <div className="bmi-meter-track">
                    <div
                      className="bmi-meter-thumb"
                      style={{ left: `${bmiResult.thumbPercent}%` }}
                    />
                  </div>
                  <div className="d-flex justify-content-between small text-muted fw-semibold mt-2">
                    <span>Underweight (&lt;18.5)</span>
                    <span>Fit (18.5–24.9)</span>
                    <span>Overweight (25+)</span>
                  </div>
                </div>

                {/* Recommended Tailored Workout Plan */}
                <div
                  className="p-3 p-md-4 rounded-4 mb-4"
                  style={{
                    background: 'var(--ip-ice)',
                    border: '1px solid rgba(2, 132, 199, 0.18)',
                  }}
                >
                  <div className="d-flex align-items-center gap-2 text-primary fw-bold small mb-1">
                    <Sparkles size={15} />
                    <span>RECOMMENDED CHENNAI WORKOUT PLAN</span>
                  </div>
                  <h3 className="h5 fw-bold mb-1">{bmiResult.planTitle}</h3>
                  <p className="small text-secondary mb-0">{bmiResult.planDesc}</p>
                </div>

                <div className="d-grid gap-2">
                  <button
                    type="button"
                    onClick={handleClaimPass}
                    className="btn btn-ip-primary btn-glow-cta d-inline-flex align-items-center justify-content-center gap-2 py-3"
                  >
                    <span>Claim 1-Day Free Trial Pass</span>
                    <ArrowRight size={18} />
                  </button>

                  {claimed && (
                    <div className="alert alert-success d-flex align-items-center gap-2 py-2 px-3 rounded-3 mb-0 mt-2 small">
                      <CheckCircle2 size={16} />
                      <span>
                        Pass details opened in WhatsApp! You can also pick your slot in the form
                        below.
                      </span>
                    </div>
                  )}
                </div>
              </TiltCard>
            </ScrollReveal3D>
          </div>
        </div>
      </div>
    </section>
  );
}
