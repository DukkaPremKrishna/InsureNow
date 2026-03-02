import { Shield, Car, Bike, HeartPulse, Users, Plane, TrendingUp,
         ChevronLeft, ChevronRight, ShieldCheck, Clock, BadgeCheck,
         Calculator, Phone, Mail } from 'lucide-react';
import { useCarousel } from '../hooks/useCarousel';
import { navigate } from '../hooks/useRouter';
import './Home.css';

const SLIDES = [
  { title: 'Health Insurance', description: 'Comprehensive health plans for you and your family.', icon: HeartPulse, from: '#f43f5e', to: '#db2777' },
  { title: 'Car Insurance',    description: 'Drive with confidence with our reliable auto coverage.', icon: Car,        from: '#3b82f6', to: '#4f46e5' },
  { title: 'Life Insurance',   description: "Secure your family's future with trusted life plans.",  icon: ShieldCheck, from: '#10b981', to: '#0d9488' },
];

const INSURANCE_TYPES = [
  { label: 'Term Insurance',   icon: Shield,     color: '#6366f1' },
  { label: 'Car Insurance',    icon: Car,        color: '#3b82f6' },
  { label: 'Bike Insurance',   icon: Bike,       color: '#f59e0b' },
  { label: 'Health Insurance', icon: HeartPulse, color: '#ef4444' },
  { label: 'Family Insurance', icon: Users,      color: '#10b981' },
  { label: 'Travel Insurance', icon: Plane,      color: '#8b5cf6' },
  { label: 'SIP',              icon: TrendingUp,  color: '#f97316' },
];

const FEATURES = [
  { icon: Users,      num: '51+',   label: 'Insurer Partners'      },
  { icon: Clock,      num: '24/7',  label: 'Customer Support'      },
  { icon: BadgeCheck, num: 'Best',  label: 'Prices Guaranteed'     },
  { icon: Calculator, num: 'Free',  label: 'SIP Calculator'        },
];

const FOOTER_COLS = [
  { title: 'Insurance',        items: ['General Insurance','Life Insurance','Term Insurance','Health Insurance','Other Insurance'] },
  { title: 'Calculators',      items: ['Investment Calculators','Income Tax Calculator','EMI Calculator','LIC Calculator','Car Insurance Calculator'] },
  { title: 'Resources',        items: ['Articles','Customer Reviews','Insurance Companies','Newsroom','Awards'] },
  { title: 'Company',          items: ['About Us','Careers','Contact Us','Legal & Admin Policies','Investor Relations'] },
  { title: 'Payment Methods',  items: ['Amex','Visa','Paytm','RuPay','Netbanking','MasterCard'] },
  { title: 'Follow Us',        items: ['Facebook','Twitter','LinkedIn','YouTube'] },
];

function Carousel() {
  const { index, animating, direction, go } = useCarousel(SLIDES.length);
  const slide = SLIDES[index];
  const Icon  = slide.icon;

  return (
    <div className="carousel">
      <div
        className={`carousel__card ${animating ? (direction > 0 ? 'carousel__card--exit-left' : 'carousel__card--exit-right') : 'carousel__card--enter'}`}
      >
        <div className="carousel__icon-wrap" style={{ background: `linear-gradient(135deg,${slide.from},${slide.to})` }}>
          <Icon size={36} color="#fff" />
        </div>
        <h3 className="carousel__title">{slide.title}</h3>
        <p className="carousel__desc">{slide.description}</p>
        <div className="carousel__dots">
          {SLIDES.map((_, i) => (
            <span key={i} className={`carousel__dot ${i === index ? 'carousel__dot--active' : ''}`} onClick={() => go(i > index ? 1 : -1)} />
          ))}
        </div>
      </div>
      <button className="carousel__nav carousel__nav--prev" onClick={() => go(-1)}><ChevronLeft size={18} /></button>
      <button className="carousel__nav carousel__nav--next" onClick={() => go(1)}><ChevronRight size={18} /></button>
    </div>
  );
}

function InsuranceCard({ label, icon: Icon, color }) {
  return (
    <button
      className="ins-card"
      style={{ '--card-color': color }}
      onClick={() => navigate(`/insurance/${encodeURIComponent(label)}`)}
    >
      <span className="ins-card__icon"><Icon size={26} color={color} /></span>
      <span className="ins-card__label">{label}</span>
      <span className="ins-card__arrow">→</span>
    </button>
  );
}

function FeatureCard({ icon: Icon, num, label }) {
  return (
    <div className="feat-card">
      <Icon size={22} color="var(--brand)" />
      <strong className="feat-card__num">{num}</strong>
      <p className="feat-card__label">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="home page-enter">
      {/* Hero */}
      <section className="home__hero">
        <div className="home__hero-left">
          <span className="home__tag">🛡️ Trusted by 2M+ Indians</span>
          <h1 className="home__hero-title">Find the Best <span className="home__accent">Insurance</span> For You</h1>
          <p className="home__hero-sub">Honest prices. Trusted coverage. Zero confusion. Compare &amp; buy the right plan in minutes.</p>
          <div className="home__hero-btns">
            <button className="home__btn-primary" onClick={() => navigate('/insurance/Health%20Insurance')}>Explore Plans</button>
            <button className="home__btn-outline" onClick={() => navigate('/about')}>Learn More</button>
          </div>
        </div>
        <Carousel />
      </section>

      {/* Insurance Grid */}
      <section className="home__section">
        <div className="home__section-head">
          <h2 className="home__section-title">What Are You Looking For?</h2>
          <p className="home__section-sub">Select a plan to get started in seconds</p>
        </div>
        <div className="home__ins-grid">
          {INSURANCE_TYPES.map((t) => <InsuranceCard key={t.label} {...t} />)}
        </div>
      </section>

      {/* Features */}
      <section className="home__features">
        <h2 className="home__section-title home__section-title--light">Why Choose InsureNow?</h2>
        <div className="home__feat-grid">
          {FEATURES.map((f) => <FeatureCard key={f.label} {...f} />)}
        </div>
      </section>

      {/* Support */}
      <section className="home__support">
        <h2 className="home__support-title">Have a Question?</h2>
        <h3 className="home__support-sub">We're Here to Help.</h3>
        <p className="home__support-desc">Our friendly support team is your extended family. We listen with undivided attention. Give us a call, request a callback or drop us an email.</p>
        <div className="home__support-contacts">
          <span><Mail size={16} /> care@insurenow.com</span>
          <span><Phone size={16} /> 0123456789</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="home__footer">
        <div className="home__footer-grid">
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="home__footer-head">{col.title}</h4>
              <ul className="home__footer-list">
                {col.items.map((item) => <li key={item} className="home__footer-item">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="home__footer-bottom">
          <p>Insurance Brokers Pvt Ltd · CIN: U74999HR2014PTC053454 · Plot No.119, Sector-44, Gurugram – 122001</p>
          <p className="home__footer-warn">⚠ BEWARE OF SPURIOUS CALLS. IRDAI officials do not sell insurance policies or collect premiums.</p>
          <p>© 2008-2026 InsureNow. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
