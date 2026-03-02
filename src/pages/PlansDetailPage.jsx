import { useState } from 'react';
import {
  Shield, Car, Bike, HeartPulse, Users, Plane, TrendingUp,
  ArrowLeft, ChevronRight, FileText, CheckCircle, Clock, X, IndianRupee,
} from 'lucide-react';
import { getUserData, addClaimToUser } from '../utils/auth';
import { navigate } from '../hooks/useRouter';
import StatusBadge from '../components/StatusBadge';
import FormField from '../components/FormField';
import Button from '../components/Button';
import './PlansDetailPage.css';

const PLAN_META = {
  'Term Insurance':   { icon: Shield,     color: '#6366f1', bg: '#eef2ff' },
  'Car Insurance':    { icon: Car,        color: '#3b82f6', bg: '#eff6ff' },
  'Bike Insurance':   { icon: Bike,       color: '#f59e0b', bg: '#fffbeb' },
  'Health Insurance': { icon: HeartPulse, color: '#ef4444', bg: '#fef2f2' },
  'Family Insurance': { icon: Users,      color: '#10b981', bg: '#f0fdf4' },
  'Travel Insurance': { icon: Plane,      color: '#8b5cf6', bg: '#f5f3ff' },
  'SIP':              { icon: TrendingUp,  color: '#f97316', bg: '#fff7ed' },
};

const PLAN_BENEFITS = {
  'Term Insurance':   ['High life cover at low premium','Tax benefit under Sec 80C','Payout on accidental death','Critical illness rider available'],
  'Car Insurance':    ['Own damage & third-party cover','Cashless repairs at 6,500+ garages','24x7 roadside assistance','NCB protection available'],
  'Bike Insurance':   ['Own damage & third-party cover','Cashless repairs at 3,000+ centers','Personal accident cover','Quick claim settlement'],
  'Health Insurance': ['5,000+ cashless hospitals','Pre & post hospitalisation cover','Annual health check-up','No-claim bonus on renewal'],
  'Family Insurance': ['Entire family under one floater','10,000+ cashless hospitals','Maternity benefit available','Critical illness cover'],
  'Travel Insurance': ['Medical emergency cover','Trip cancellation protection','Baggage & passport loss cover','24x7 international helpline'],
  'SIP':              ['Disciplined wealth creation','Rupee cost averaging benefit','Flexible SIP amount & tenure','Tax saving ELSS options available'],
};

function ClaimModal({ plan, onClose, onSubmit }) {
  const [form, setForm] = useState({ type: plan.type, amount: '', date: '', reason: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!form.amount || !form.date || !form.reason) { setError('Please fill all fields.'); return; }
    onSubmit(form);
    setDone(true);
    setTimeout(onClose, 1500);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal__header">
          <h3 className="modal__title">Raise Claim for {plan.type}</h3>
          <button className="modal__close" onClick={onClose}><X size={18} /></button>
        </div>
        {done ? (
          <div className="modal__success">
            <CheckCircle size={44} color="var(--success)" />
            <strong>Claim Submitted!</strong>
            <span>Your claim is now Under Review.</span>
          </div>
        ) : (
          <>
            {error && <div className="modal__error">{error}</div>}
            <div className="modal__form">
              <FormField name="amount" label="Claim Amount (₹)" type="number" required
                placeholder="Enter claim amount" value={form.amount}
                onChange={(e) => setForm(p => ({ ...p, amount: e.target.value }))} />
              <FormField name="date" label="Date of Incident" type="date" required
                value={form.date} onChange={(e) => setForm(p => ({ ...p, date: e.target.value }))} />
              <FormField name="reason" label="Reason for Claim" type="textarea" required
                placeholder="Describe the incident briefly"
                value={form.reason} onChange={(e) => setForm(p => ({ ...p, reason: e.target.value }))} />
              <Button fullWidth size="lg" onClick={submit}>Submit Claim</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function PlanCard({ plan, onClick }) {
  const meta = PLAN_META[plan.type] || { icon: Shield, color: '#6366f1', bg: '#eef2ff' };
  const Icon = meta.icon;
  return (
    <div className="plan-card" onClick={onClick}>
      <div className="plan-card__icon" style={{ background: meta.bg }}>
        <Icon size={24} color={meta.color} />
      </div>
      <div className="plan-card__info">
        <h4 className="plan-card__type">{plan.type}</h4>
        <p className="plan-card__meta">
          Annual Premium: <strong>{plan.premium}</strong> · {new Date(plan.purchasedAt).toLocaleDateString('en-IN')}
        </p>
        <p className="plan-card__id">{plan.id}</p>
      </div>
      <div className="plan-card__right">
        <StatusBadge status={plan.status} />
        <ChevronRight size={16} color="var(--text-light)" />
      </div>
    </div>
  );
}

function PlanDetail({ plan, session, onBack }) {
  const meta = PLAN_META[plan.type] || { icon: Shield, color: '#6366f1', bg: '#eef2ff' };
  const Icon = meta.icon;
  const benefits = PLAN_BENEFITS[plan.type] || [];
  const [showClaim, setShowClaim] = useState(false);
  const [, refresh] = useState(0);

  const handleClaim = (form) => {
    addClaimToUser(session.email, form);
    refresh(n => n + 1);
  };

  return (
    <div className="plan-detail page-enter">
      <button className="plan-detail__back" onClick={onBack}>
        <ArrowLeft size={15} /> Back to My Plans
      </button>

      {/* Hero */}
      <div className="plan-detail__hero" style={{ background: meta.bg, borderColor: meta.color + '30' }}>
        <div className="plan-detail__hero-icon" style={{ background: meta.color + '18' }}>
          <Icon size={36} color={meta.color} />
        </div>
        <div className="plan-detail__hero-info">
          <h2 className="plan-detail__type" style={{ color: meta.color }}>{plan.type}</h2>
          <p className="plan-detail__id">Policy ID: {plan.id}</p>
          <StatusBadge status={plan.status} />
        </div>
        <div className="plan-detail__hero-right">
          <div className="plan-detail__premium-label">Annual Premium</div>
          <div className="plan-detail__premium-val" style={{ color: meta.color }}>{plan.premium}</div>
          <div className="plan-detail__date">Since {new Date(plan.purchasedAt).toLocaleDateString('en-IN', { year:'numeric', month:'long', day:'numeric' })}</div>
        </div>
      </div>

      <div className="plan-detail__body">
        {/* Details */}
        <div className="plan-detail__card">
          <h3 className="plan-detail__section-title">Plan Details</h3>
          <div className="plan-detail__rows">
            {[
              { label: 'Policy ID',          val: plan.id },
              { label: 'Insurance Type',     val: plan.type },
              { label: 'Status',             val: <StatusBadge status={plan.status} /> },
              { label: 'Annual Premium',     val: plan.premium },
              { label: 'Purchase Date',      val: new Date(plan.purchasedAt).toLocaleDateString('en-IN') },
              { label: 'Next Renewal',       val: new Date(new Date(plan.purchasedAt).setFullYear(new Date(plan.purchasedAt).getFullYear() + 1)).toLocaleDateString('en-IN') },
            ].map((r) => (
              <div key={r.label} className="plan-detail__row">
                <span className="plan-detail__row-label">{r.label}</span>
                <span className="plan-detail__row-val">{r.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="plan-detail__card">
          <h3 className="plan-detail__section-title">Plan Benefits</h3>
          <div className="plan-detail__benefits">
            {benefits.map((b) => (
              <div key={b} className="plan-detail__benefit">
                <CheckCircle size={15} color={meta.color} style={{ flexShrink: 0 }} />
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="plan-detail__actions">
            <Button icon={FileText} color={meta.color} onClick={() => setShowClaim(true)}>
              Raise a Claim
            </Button>
            <Button variant="outline" color={meta.color} onClick={() => navigate('/claims')}>
              View My Claims
            </Button>
          </div>
        </div>
      </div>

      {showClaim && (
        <ClaimModal plan={plan} onClose={() => setShowClaim(false)} onSubmit={handleClaim} />
      )}
    </div>
  );
}

export default function PlansDetailPage({ session }) {
  const [selected, setSelected] = useState(null);

  const userData = session ? getUserData(session.email) : null;
  const plans    = userData?.plans || [];

  if (!session) return (
    <div className="plans-page page-enter">
      <div className="plans-empty">
        <Shield size={52} color="var(--border)" />
        <h3>Login Required</h3>
        <p>Please sign in to view your insurance plans.</p>
        <Button onClick={() => navigate('/login')}>Login / Register</Button>
      </div>
    </div>
  );

  if (selected) return (
    <div className="plans-page page-enter">
      <PlanDetail plan={selected} session={session} onBack={() => setSelected(null)} />
    </div>
  );

  return (
    <div className="plans-page page-enter">
      <div className="plans-page__header">
        <button className="plans-page__back" onClick={() => navigate('/')}>
          <ArrowLeft size={15} /> Back
        </button>
        <h1 className="plans-page__title">My Insurance Plans</h1>
        <p className="plans-page__sub">{plans.length > 0 ? `${plans.length} active plan${plans.length > 1 ? 's' : ''}` : 'No plans yet'}</p>
      </div>

      <div className="plans-page__body">
        {plans.length === 0 ? (
          <div className="plans-empty">
            <Shield size={52} color="var(--border)" />
            <h3>No Plans Yet</h3>
            <p>Browse and buy insurance plans to see them here.</p>
            <Button onClick={() => navigate('/')}>Browse Plans</Button>
          </div>
        ) : (
          <div className="plans-list">
            {[...plans].reverse().map((plan) => (
              <PlanCard key={plan.id} plan={plan} onClick={() => setSelected(plan)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
