import { ShieldCheck, Users, Award, Heart, TrendingUp, CheckCircle, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './AboutPage.css';

const TEAM = [
  { name:'Arjun Mehta',  role:'CEO & Co-founder',       initials:'AM', color:'#6366f1' },
  { name:'Priya Singh',  role:'CTO & Co-founder',       initials:'PS', color:'#10b981' },
  { name:'Ravi Kumar',   role:'Head of Insurance',      initials:'RK', color:'#f59e0b' },
  { name:'Meera Nair',   role:'Head of Claims',         initials:'MN', color:'#ef4444' },
];

const TIMELINE = [
  { year:'2008', event:'InsureNow founded with a vision to simplify insurance for every Indian.' },
  { year:'2012', event:'Reached 100,000 customers across 20 major Indian cities.' },
  { year:'2016', event:'Launched mobile app and partnered with 30+ insurance companies.' },
  { year:'2019', event:'IRDAI Composite Broker License awarded — Registration No. 742.' },
  { year:'2022', event:'Crossed ₹500 Crore in claims processed for our customers.' },
  { year:'2026', event:'Serving 2M+ customers with 51+ insurer partnerships.' },
];

const VALUES = [
  { title:'Transparency', desc:'All costs shown upfront. No hidden charges, no fine-print surprises.' },
  { title:'Customer First', desc:'Every decision we make is driven by what\'s best for our customers.' },
  { title:'Digital First', desc:'Buy, manage and claim your insurance 100% online — no paperwork.' },
  { title:'Trust', desc:'IRDAI licensed and regulated. Your data and money are always safe.' },
];

const STATS = [
  { icon: Users,      num:'2M+',     label:'Happy Customers',      color:'#6366f1' },
  { icon: ShieldCheck,num:'51+',     label:'Insurance Partners',   color:'#10b981' },
  { icon: Award,      num:'₹500Cr+', label:'Claims Settled',       color:'#f59e0b' },
  { icon: Heart,      num:'4.8/5',   label:'Customer Rating',      color:'#ef4444' },
  { icon: TrendingUp, num:'18 yrs',  label:'Industry Experience',  color:'#8b5cf6' },
];

export default function AboutPage() {
  return (
    <div className="about page-enter">
      <PageHeader
        icon={Info}
        title="About InsureNow"
        subtitle="India's most trusted insurance marketplace, simplifying protection since 2008."
        gradient="linear-gradient(135deg,#0f172a,#1e293b,#334155)"
      />

      {/* Mission */}
      <section className="about__mission">
        <div className="about__mission-card">
          <ShieldCheck size={40} color="var(--brand)" />
          <h2 className="about__mission-title">Our Mission</h2>
          <p className="about__mission-text">
            To make insurance accessible, understandable, and affordable for every Indian family.
            We believe financial protection shouldn't be complicated — it should be honest,
            transparent, and built around the customer's real needs.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="about__stats">
        {STATS.map((s) => {
          const SIcon = s.icon;
          return (
            <div key={s.label} className="about__stat-card">
              <div className="about__stat-icon" style={{ background: s.color+'15' }}>
                <SIcon size={22} color={s.color} />
              </div>
              <span className="about__stat-num" style={{ color: s.color }}>{s.num}</span>
              <span className="about__stat-label">{s.label}</span>
            </div>
          );
        })}
      </section>

      <div className="about__two-col">
        {/* Values */}
        <div className="about__card">
          <h2 className="about__card-title">Our Values</h2>
          {VALUES.map((v) => (
            <div key={v.title} className="about__value">
              <CheckCircle size={17} color="var(--brand)" style={{ flexShrink:0, marginTop:2 }} />
              <div>
                <strong className="about__value-title">{v.title}</strong>
                <p className="about__value-desc">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="about__card">
          <h2 className="about__card-title">Our Journey</h2>
          {TIMELINE.map((t, i) => (
            <div key={t.year} className="about__tl-item">
              <span className="about__tl-year">{t.year}</span>
              <div className="about__tl-spine">
                <div className="about__tl-dot" />
                {i < TIMELINE.length-1 && <div className="about__tl-line" />}
              </div>
              <p className="about__tl-text">{t.event}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <section className="about__team">
        <h2 className="about__section-title">Leadership Team</h2>
        <div className="about__team-grid">
          {TEAM.map((t) => (
            <div key={t.name} className="about__team-card">
              <div className="about__team-avatar" style={{ background: t.color }}>{t.initials}</div>
              <strong className="about__team-name">{t.name}</strong>
              <span className="about__team-role">{t.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Legal */}
      <footer className="about__legal">
        InsureNow is registered as a Composite Broker · Registration No. 742 · IRDA/DB 797/19 · Valid till 09/06/2027 ·
        CIN: U74999HR2014PTC053454 · Plot No.119, Sector-44, Gurugram – 122001, Haryana
      </footer>
    </div>
  );
}
