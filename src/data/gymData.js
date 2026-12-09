import heroImg from '../assets/images/hero-dumbbell-row.jpg';
import functionalImg from '../assets/images/functional-lunge.jpg';
import strengthRackImg from '../assets/images/strength-rack.avif';
import personalCoachingImg from '../assets/images/personal-coaching.avif';
import facilityMachinesImg from '../assets/images/facility-machines.avif';
import transformationFlexImg from '../assets/images/transformation-flex.jpg';
import athleteBenchImg from '../assets/images/athlete-bench.jpeg';

export const GYM_CONTACT = {
  name: 'IRONPULSE FITNESS — CHENNAI',
  shortName: 'IRONPULSE CHENNAI',
  phoneDisplay: '+91 9344896035',
  phoneRaw: '919344896035',
  telHref: 'tel:+919344896035',
  address: '100 Feet Road, Velachery, Chennai - 600042',
  timings: '5:30 AM – 10:30 PM (Mon – Sun)',
};

export const GYM_IMAGES = {
  hero: {
    src: heroImg,
    alt: 'Member performing dumbbell rows in sunlit IronPulse Chennai strength studio',
    caption: 'Precision Strength Studio — 100 Feet Road, Velachery',
  },
  strength: {
    src: strengthRackImg,
    alt: 'Athlete training with heavy dumbbells at the free-weight rack',
    caption: 'Olympic Free-Weight & Hypertrophy Zone',
  },
  functional: {
    src: functionalImg,
    alt: 'Functional overhead plate lunge workout in bright training bay',
    caption: 'Functional CrossFit & Athletic Conditioning',
  },
  coaching: {
    src: personalCoachingImg,
    alt: 'Personal transformation workout on the main training floor',
    caption: '1-on-1 Personal Transformation Coaching',
  },
  machines: {
    src: facilityMachinesImg,
    alt: 'Symmetrical biomechanical plate-loaded machine arena with blue LED accents',
    caption: 'Pro Biomechanical Machine & Recovery Arena',
  },
  transformation: {
    src: transformationFlexImg,
    alt: 'IronPulse athlete showcasing strength transformation',
    caption: '90-Day Body Recomposition & Muscle Gain',
  },
  recoveryBench: {
    src: athleteBenchImg,
    alt: 'Strength athlete resting between heavy dumbbell sets',
    caption: 'Dedicated Strength & Locker/Steam Amenities',
  },
};

export const TRAINING_PROGRAMS = [
  {
    id: 'strength',
    badge: 'Most Requested',
    title: 'Strength & Hypertrophy',
    description:
      'Calibrated Olympic barbells, competition plates, and progressive overload programming tailored for lean muscle mass and raw power.',
    metrics: ['45+ Pro Stations', 'Periodized Splits', 'Coach Spotters'],
    image: GYM_IMAGES.strength.src,
    imageAlt: GYM_IMAGES.strength.alt,
    objectPosition: 'center 22%',
    icon: 'Dumbbell',
  },
  {
    id: 'crossfit',
    badge: 'High Energy',
    title: 'Functional CrossFit',
    description:
      'Explosive turf sleds, kettlebell complexes, battle ropes, and metabolic circuits designed to skyrocket agility, core stability, and stamina.',
    metrics: ['Turf Sprint Track', 'Small-Group WODs', 'Mobility Drills'],
    image: GYM_IMAGES.functional.src,
    imageAlt: GYM_IMAGES.functional.alt,
    objectPosition: 'center 15%',
    icon: 'Flame',
  },
  {
    id: 'cardio',
    badge: 'Fat Burn Arena',
    title: 'Cardio & HIIT Arena',
    description:
      'Smart curved treadmills, Assault air bikes, rowing ergometers, and heart-rate tracked HIIT zones built for rapid fat loss without muscle burn.',
    metrics: ['Heart-Rate Zones', '650+ kcal / Session', 'Air-Cooled Floor'],
    image: GYM_IMAGES.hero.src,
    imageAlt: GYM_IMAGES.hero.alt,
    objectPosition: 'center 20%',
    icon: 'HeartPulse',
  },
  {
    id: 'coaching',
    badge: '1-on-1 Results',
    title: 'Personal Transformation Coaching',
    description:
      'Certified Chennai transformation specialists build your custom workout split, Tamil/South-Indian friendly macro plan, and weekly InBody check-ins.',
    metrics: ['Custom Diet Blueprint', 'Weekly InBody Scan', 'Dedicated Coach'],
    image: GYM_IMAGES.coaching.src,
    imageAlt: GYM_IMAGES.coaching.alt,
    objectPosition: 'center 15%',
    icon: 'Trophy',
  },
  {
    id: 'amenities',
    badge: 'Premium Comfort',
    title: 'Pro Machines & Steam / Locker Zone',
    description:
      'Imported plate-loaded biomechanics paired with hygienic digital lockers, chilled protein bar access, and soothing post-workout steam recovery.',
    metrics: ['Digital Lockers', 'Steam & Shower', 'Biomechanical Gear'],
    image: GYM_IMAGES.machines.src,
    imageAlt: GYM_IMAGES.machines.alt,
    objectPosition: 'center center',
    icon: 'Sparkles',
  },
];

export const FACILITY_GALLERY = [
  {
    id: 'gal-machines',
    tag: 'Equipment Arena',
    title: 'Biomechanical Machine Row',
    subtitle: 'Precision joint-friendly resistance with electric-blue studio lighting.',
    src: GYM_IMAGES.machines.src,
    alt: GYM_IMAGES.machines.alt,
    objectPosition: 'center center',
    colClass: 'col-lg-5',
  },
  {
    id: 'gal-transformation',
    tag: 'Member Transformation',
    title: 'Hypertrophy & Contest Prep',
    subtitle: 'Structured 12-week coaching for visible definition and strength.',
    src: GYM_IMAGES.transformation.src,
    alt: GYM_IMAGES.transformation.alt,
    objectPosition: 'center 18%',
    colClass: 'col-lg-3 col-md-6',
  },
  {
    id: 'gal-bench',
    tag: 'Heavy Iron Bay',
    title: 'Dedicated Dumbbell & Bench Zone',
    subtitle: '2.5 kg to 60 kg rubberized pro dumbbells with shock-absorbent flooring.',
    src: GYM_IMAGES.recoveryBench.src,
    alt: GYM_IMAGES.recoveryBench.alt,
    objectPosition: 'center 15%',
    colClass: 'col-lg-4 col-md-6',
  },
  {
    id: 'gal-functional',
    tag: 'Athletic Conditioning',
    title: 'Overhead & Core Mobility Deck',
    subtitle: 'Sunlit Velachery training deck built for functional movement.',
    src: GYM_IMAGES.functional.src,
    alt: GYM_IMAGES.functional.alt,
    objectPosition: 'center 15%',
    colClass: 'col-lg-4 col-md-6',
  },
  {
    id: 'gal-coaching',
    tag: 'Guided Coaching',
    title: 'Floor Coach Assistance',
    subtitle: 'Form correction and progressive tracking on every set.',
    src: GYM_IMAGES.coaching.src,
    alt: GYM_IMAGES.coaching.alt,
    objectPosition: 'center 18%',
    colClass: 'col-lg-4 col-md-6',
  },
  {
    id: 'gal-rack',
    tag: 'Free-Weight Studio',
    title: 'High-Capacity Dumbbell Racks',
    subtitle: 'Zero wait time even during 6 AM & 7 PM peak Velachery hours.',
    src: GYM_IMAGES.strength.src,
    alt: GYM_IMAGES.strength.alt,
    objectPosition: 'center 22%',
    colClass: 'col-lg-4 col-md-12',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'starter',
    tier: 'Starter Monthly',
    price: '₹1,999',
    period: '/ month',
    tagline: 'Flexible monthly access for Velachery regulars',
    badge: null,
    popular: false,
    savings: 'Zero long-term lock-in',
    features: [
      'Full Access: 5:30 AM – 10:30 PM',
      'Strength, Cardio & Functional Zones',
      '1 Complimentary Body Assessment',
      'General Floor Trainer Guidance',
      'Digital Locker & Shower Access',
    ],
  },
  {
    id: 'newyear-special',
    tier: 'New Year Special: 3 + 1 Month Free',
    price: '₹4,999',
    period: '/ 4 months',
    tagline: 'Effective ₹1,249/mo — Flat 30% Off New Year 2027 Batch',
    badge: 'Most Popular',
    popular: true,
    savings: 'Save ₹3,000 + Free Body Assessment',
    features: [
      '4 Full Months (3 Months + 1 Month FREE)',
      'Free InBody Composition Assessment',
      'Personalized 12-Week Workout Blueprint',
      'Nutrition & Macro Starter Guide',
      'Priority Morning / Evening Slot Access',
      'Steam & Recovery Lounge Included',
    ],
  },
  {
    id: 'annual-pro',
    tier: 'Annual Pro Transformation',
    price: '₹11,999',
    period: '/ year',
    tagline: 'Effective ₹999/mo — Complete year-round transformation',
    badge: 'Best Value',
    popular: false,
    savings: 'Save ₹12,000 Annually',
    features: [
      '12 Months All-Zone Unlimited Access',
      'Monthly InBody Scan & Progress Audit',
      '2 Personal Training Kickstart Sessions',
      'Custom Fat-Loss or Muscle-Gain Meal Plan',
      '30-Day Membership Freeze Option',
      'Steam, Locker & Guest Pass Perks',
    ],
  },
];

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${GYM_CONTACT.phoneRaw}?text=${encoded}`;
}
