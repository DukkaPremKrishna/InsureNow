import { useState } from 'react';
import { Phone, CheckCircle, Shield, Car, Bike, HeartPulse, Users, Plane, TrendingUp, Clock } from 'lucide-react';
import { navigate } from '../hooks/useRouter';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import Button from '../components/Button';
import './GetQuotePage.css';

const TYPES = [
  { label:'Term Insurance',   icon: Shield,     color:'#6366f1' },
  { label:'Car Insurance',    icon: Car,        color:'#3b82f6' },
  { label:'Bike Insurance',   icon: Bike,       color:'#f59e0b' },
  { label:'Health Insurance', icon: HeartPulse, color:'#ef4444' },
  { label:'Family Insurance', icon: Users,      color:'#10b981' },
  { label:'Travel Insurance', icon: Plane,      color:'#8b5cf6' },
  { label:'SIP / Investment', icon: TrendingUp,  color:'#f97316' },
];

const SLOTS = ['9:00 AM – 10:00 AM','10:00 AM – 11:00 AM','11:00 AM – 12:00 PM','2:00 PM – 3:00 PM','3:00 PM – 4:00 PM','4:00 PM – 5:00 PM'];

export default function GetQuotePage({ session }) {
  const [form, setForm] = useState({
    name:          session?.name  || '',
    email:         session?.email || '',
    phone:         '',
    selectedTypes: [],
    timeSlot:      '',
    message:       '',
  });
  const [error,     setError]     = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const toggleType = (label) => {
    setForm((p) => ({
      ...p,
      selectedTypes: p.selectedTypes.includes(label)
        ? p.selectedTypes.filter((t) => t !== label)
        : [...p.selectedTypes, label],
    }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || form.selectedTypes.length === 0) {
      setError('Please fill your name, phone number, and select at least one insurance type.'); return;
    }
    const reqs = JSON.parse(localStorage.getItem('insurenow_quote_requests') || '[]');
    reqs.push({ ...form, requestedAt: new Date().toISOString(), status: 'Pending Callback' });
    localStorage.setItem('insurenow_quote_requests', JSON.stringify(reqs));
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="quote page-enter">
      <div className="quote__success">
        <div className="quote__success-icon"><CheckCircle size={52} color="var(--success)" /></div>
        <h2 className="quote__success-title">Request Received!</h2>
        <p className="quote__success-sub">
          Thank you, <strong>{form.name}</strong>! Our advisor will call you at <strong>{form.phone}</strong>
          {form.timeSlot ? ` during ${form.timeSlot}` : ' shortly'}.
        </p>
        <div className="quote__success-detail">
          <div className="quote__success-row"><span>Interested in:</span><strong>{form.selectedTypes.join(', ')}</strong></div>
          {form.timeSlot && <div className="quote__success-row"><span>Preferred time:</span><strong>{form.timeSlot}</strong></div>}
        </div>
        <div className="quote__success-btns">
          <Button size="lg" onClick={() => navigate('/')}>Back to Home</Button>
          <Button variant="outline" onClick={() => { setSubmitted(false); setForm({ name:session?.name||'', email:session?.email||'', phone:'', selectedTypes:[], timeSlot:'', message:'' }); }}>
            Submit Another
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="quote page-enter">
      <PageHeader
        icon={Phone}
        title="Get a Free Quote"
        subtitle="Tell us what you need and our advisor will call you back"
        gradient="linear-gradient(135deg,#065f46,#10b981,#34d399)"
      />

      <div className="quote__body">
        <div className="quote__form-card">
          {error && <div className="quote__error">{error}</div>}

          {/* Personal info */}
          <section className="quote__section">
            <h3 className="quote__section-title">Your Details</h3>
            <div className="quote__form-grid">
              <FormField name="name"  label="Full Name" required
                placeholder="Enter your full name"
                value={form.name} onChange={handleChange} />
              <FormField name="phone" label="Phone Number" required
                placeholder="Enter your phone number"
                value={form.phone} onChange={handleChange} />
              <FormField name="email" label="Email Address" type="email"
                placeholder="Enter your email address"
                value={form.email} onChange={handleChange} />
              <FormField name="timeSlot" label="Preferred Call Time" type="select"
                options={SLOTS}
                value={form.timeSlot} onChange={handleChange} />
            </div>
          </section>

          {/* Type selection */}
          <section className="quote__section">
            <h3 className="quote__section-title">What are you interested in? <span className="quote__req">*</span></h3>
            <p className="quote__section-sub">Select one or more insurance types</p>
            <div className="quote__type-grid">
              {TYPES.map((t) => {
                const TIcon = t.icon;
                const sel   = form.selectedTypes.includes(t.label);
                return (
                  <button
                    key={t.label}
                    className={`quote__type-card ${sel ? 'quote__type-card--selected' : ''}`}
                    style={{ '--tc': t.color }}
                    onClick={() => toggleType(t.label)}
                  >
                    <span className="quote__type-icon"><TIcon size={22} color={t.color} /></span>
                    <span className="quote__type-label">{t.label}</span>
                    {sel && <CheckCircle size={13} color={t.color} className="quote__type-check" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Message */}
          <section className="quote__section">
            <h3 className="quote__section-title">Anything else?</h3>
            <FormField name="message" type="textarea" rows={3}
              placeholder="E.g. I have a pre-existing condition, I want coverage for my parents, etc."
              value={form.message} onChange={handleChange} />
          </section>

          <Button size="lg" icon={Phone} color="#10b981" fullWidth onClick={handleSubmit}>
            Request Free Callback
          </Button>
          <p className="quote__disclaimer">By submitting you agree to receive a call from our advisor. We never spam.</p>
        </div>

        {/* Side info */}
        <aside className="quote__side">
          <div className="quote__info-card">
            <h4 className="quote__info-title">What happens next?</h4>
            {['You submit this form','Our advisor reviews your needs','We call you at your preferred time','Get a customised quote in minutes','Buy your plan instantly online'].map((s, i) => (
              <div key={i} className="quote__step">
                <span className="quote__step-num">{i+1}</span>
                <span className="quote__step-text">{s}</span>
              </div>
            ))}
          </div>
          <div className="quote__info-card">
            <h4 className="quote__info-title">Why InsureNow?</h4>
            {['Zero hidden charges','Compare 51+ insurers','5-minute policy issuance','24x7 claim support','100% digital process'].map((f) => (
              <div key={f} className="quote__feat">
                <CheckCircle size={13} color="var(--success)" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
