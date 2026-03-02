import { useState } from 'react';
import { FileText, Plus, CheckCircle, X, Shield, ArrowLeft, ChevronRight, Clock, AlertCircle, XCircle } from 'lucide-react';
import { getUserData, addClaimToUser } from '../utils/auth';
import { navigate } from '../hooks/useRouter';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import StatusBadge from '../components/StatusBadge';
import Button from '../components/Button';
import './ClaimsPage.css';

const STATUS_ICON = { 'Under Review': Clock, 'Approved': CheckCircle, 'Rejected': XCircle, 'Processing': AlertCircle };

function ClaimModal({ plans, onClose, onSubmit }) {
  const [form, setForm] = useState({ type: '', amount: '', date: '', reason: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.type || !form.amount || !form.date || !form.reason) {
      setError('Please fill in all fields.'); return;
    }
    onSubmit(form);
    setDone(true);
    setTimeout(onClose, 1600);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal__header">
          <h3 className="modal__title">Raise a Claim</h3>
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
              <FormField name="type" label="Insurance Type" type="select" required
                options={plans.length > 0 ? plans.map(p => p.type) : ['Term Insurance','Car Insurance','Bike Insurance','Health Insurance','Family Insurance','Travel Insurance']}
                value={form.type} onChange={handleChange} />
              <FormField name="amount" label="Claim Amount (₹)" type="number" required
                placeholder="Enter the claim amount"
                value={form.amount} onChange={handleChange} />
              <FormField name="date" label="Date of Incident" type="date" required
                value={form.date} onChange={handleChange} />
              <FormField name="reason" label="Reason for Claim" type="textarea" required
                placeholder="Describe what happened"
                value={form.reason} onChange={handleChange} />
              <Button fullWidth size="lg" onClick={submit}>Submit Claim</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ClaimRow({ claim, onClick }) {
  const SIcon = STATUS_ICON[claim.status] || Clock;
  const statusColors = { 'Under Review': '#f59e0b', 'Approved': '#10b981', 'Rejected': '#ef4444', 'Processing': '#6366f1' };
  const color = statusColors[claim.status] || '#94a3b8';

  return (
    <div className="claim-row" onClick={onClick}>
      <div className="claim-row__icon" style={{ background: color + '15' }}>
        <SIcon size={18} color={color} />
      </div>
      <div className="claim-row__info">
        <div className="claim-row__top">
          <span className="claim-row__type">{claim.type}</span>
          <StatusBadge status={claim.status} />
        </div>
        <p className="claim-row__reason">{claim.reason}</p>
        <p className="claim-row__date">
          Incident: {claim.date} · Raised: {new Date(claim.raisedAt).toLocaleDateString('en-IN')}
        </p>
      </div>
      <div className="claim-row__right">
        <span className="claim-row__amount">₹{parseInt(claim.amount).toLocaleString('en-IN')}</span>
        <ChevronRight size={16} color="var(--text-light)" />
      </div>
    </div>
  );
}

function ClaimDetail({ claim, onBack }) {
  const statusColors = { 'Under Review': '#f59e0b', 'Approved': '#10b981', 'Rejected': '#ef4444', 'Processing': '#6366f1' };
  const color = statusColors[claim.status] || '#94a3b8';
  const SIcon = STATUS_ICON[claim.status] || Clock;

  const TIMELINE = [
    { label: 'Claim Raised', done: true, date: new Date(claim.raisedAt).toLocaleDateString('en-IN') },
    { label: 'Under Review', done: ['Under Review','Approved','Rejected','Processing'].includes(claim.status), date: claim.status !== 'Pending' ? 'In progress' : '' },
    { label: 'Documents Verified', done: ['Approved','Processing'].includes(claim.status), date: '' },
    { label: 'Settlement', done: claim.status === 'Approved', date: claim.status === 'Approved' ? 'Completed' : 'Pending' },
  ];

  return (
    <div className="claim-detail page-enter">
      <button className="claim-detail__back" onClick={onBack}>
        <ArrowLeft size={15} /> Back to Claims
      </button>

      {/* Hero */}
      <div className="claim-detail__hero" style={{ borderColor: color + '30', background: color + '08' }}>
        <div className="claim-detail__hero-icon" style={{ background: color + '18' }}>
          <SIcon size={28} color={color} />
        </div>
        <div className="claim-detail__hero-info">
          <h2 className="claim-detail__type">{claim.type}</h2>
          <code className="claim-detail__id">{claim.id}</code>
          <StatusBadge status={claim.status} />
        </div>
        <div className="claim-detail__hero-amount">
          <div className="claim-detail__amount-label">Claimed Amount</div>
          <div className="claim-detail__amount-val" style={{ color }}>
            ₹{parseInt(claim.amount).toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      <div className="claim-detail__body">
        {/* Details */}
        <div className="claim-detail__card">
          <h3 className="claim-detail__section-title">Claim Details</h3>
          <div className="claim-detail__rows">
            {[
              { label: 'Claim ID',         val: claim.id },
              { label: 'Insurance Type',   val: claim.type },
              { label: 'Claim Amount',     val: `₹${parseInt(claim.amount).toLocaleString('en-IN')}` },
              { label: 'Date of Incident', val: claim.date },
              { label: 'Date Raised',      val: new Date(claim.raisedAt).toLocaleDateString('en-IN') },
              { label: 'Current Status',   val: <StatusBadge status={claim.status} /> },
              { label: 'Reason',           val: claim.reason },
            ].map((r) => (
              <div key={r.label} className="claim-detail__row">
                <span className="claim-detail__row-label">{r.label}</span>
                <span className="claim-detail__row-val">{r.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="claim-detail__card">
          <h3 className="claim-detail__section-title">Claim Progress</h3>
          <div className="claim-timeline">
            {TIMELINE.map((step, i) => (
              <div key={step.label} className="claim-timeline__step">
                <div className="claim-timeline__spine">
                  <div className={`claim-timeline__dot ${step.done ? 'claim-timeline__dot--done' : ''}`}
                    style={step.done ? { background: color } : {}} />
                  {i < TIMELINE.length - 1 && (
                    <div className={`claim-timeline__line ${step.done ? 'claim-timeline__line--done' : ''}`}
                      style={step.done ? { background: color + '40' } : {}} />
                  )}
                </div>
                <div className="claim-timeline__content">
                  <span className={`claim-timeline__label ${step.done ? 'claim-timeline__label--done' : ''}`}
                    style={step.done ? { color } : {}}>
                    {step.label}
                  </span>
                  {step.date && <span className="claim-timeline__date">{step.date}</span>}
                </div>
              </div>
            ))}
          </div>

          {claim.status === 'Under Review' && (
            <div className="claim-detail__info-box">
              <Clock size={16} color="#f59e0b" />
              <p>Our team typically processes claims within 7-10 working days. You'll receive updates via email.</p>
            </div>
          )}
          {claim.status === 'Approved' && (
            <div className="claim-detail__info-box claim-detail__info-box--success">
              <CheckCircle size={16} color="#10b981" />
              <p>Your claim has been approved! The settlement amount will be credited to your registered bank account within 3-5 working days.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, sub, btnLabel, onBtn }) {
  return (
    <div className="claims-empty">
      <Icon size={52} color="var(--border)" />
      <h3 className="claims-empty__title">{title}</h3>
      <p className="claims-empty__sub">{sub}</p>
      <Button onClick={onBtn}>{btnLabel}</Button>
    </div>
  );
}

export default function ClaimsPage({ session }) {
  const [showModal,  setShowModal]  = useState(false);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [, forceUpdate] = useState(0);

  const userData = session ? getUserData(session.email) : null;
  const claims   = userData?.claims || [];
  const plans    = userData?.plans  || [];

  const handleSubmit = (form) => {
    addClaimToUser(session.email, form);
    forceUpdate((n) => n + 1);
  };

  // Show detail view
  if (selectedClaim) {
    return (
      <div className="claims page-enter">
        <ClaimDetail claim={selectedClaim} onBack={() => setSelectedClaim(null)} />
      </div>
    );
  }

  return (
    <div className="claims page-enter">
      <PageHeader
        icon={FileText}
        title="My Claims"
        subtitle={session ? `All claims raised by ${session.name}` : 'Login to manage your claims'}
        gradient="linear-gradient(135deg,#4338ca,#6366f1,#818cf8)"
      />

      <div className="claims__body">
        {!session ? (
          <EmptyState icon={Shield} title="Login Required"
            sub="Sign in to view and raise claims."
            btnLabel="Login / Register" onBtn={() => navigate('/login')} />
        ) : (
          <>
            <div className="claims__topbar">
              <div className="claims__summary">
                {[
                  { label: 'Total Claims', val: claims.length, color: 'var(--brand)' },
                  { label: 'Under Review', val: claims.filter(c => c.status === 'Under Review').length, color: 'var(--warning)' },
                  { label: 'Approved',     val: claims.filter(c => c.status === 'Approved').length, color: 'var(--success)' },
                  { label: 'Total Amount', val: '₹' + claims.reduce((s, c) => s + parseInt(c.amount || 0), 0).toLocaleString('en-IN'), color: '#3b82f6' },
                ].map((s) => (
                  <div key={s.label} className="claims__stat">
                    <span className="claims__stat-val" style={{ color: s.color }}>{s.val}</span>
                    <span className="claims__stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
              <Button icon={Plus} onClick={() => setShowModal(true)}>Raise New Claim</Button>
            </div>

            {claims.length === 0 ? (
              <EmptyState icon={FileText} title="No Claims Yet"
                sub="When you raise a claim, it will appear here with status tracking."
                btnLabel="Raise Your First Claim" onBtn={() => setShowModal(true)} />
            ) : (
              <div className="claims__list">
                <p className="claims__hint">Click on a claim to view details</p>
                {[...claims].reverse().map((claim) => (
                  <ClaimRow key={claim.id} claim={claim} onClick={() => setSelectedClaim(claim)} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {showModal && (
        <ClaimModal plans={plans} onClose={() => setShowModal(false)} onSubmit={handleSubmit} />
      )}
    </div>
  );
}
