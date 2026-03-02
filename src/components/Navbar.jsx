import { useState, useRef, useEffect } from 'react';
import {
  ShieldCheck, ChevronDown, User, LogOut, FileText,
  Calculator, Info, Phone, Shield, Car, Bike,
  HeartPulse, Users, Plane, TrendingUp, Menu, X,
} from 'lucide-react';
import { getUserData } from '../utils/auth';
import { navigate } from '../hooks/useRouter';
import StatusBadge from './StatusBadge';
import './Navbar.css';

const PLAN_META = {
  'Term Insurance':   { icon: Shield,     color: '#6366f1' },
  'Car Insurance':    { icon: Car,        color: '#3b82f6' },
  'Bike Insurance':   { icon: Bike,       color: '#f59e0b' },
  'Health Insurance': { icon: HeartPulse, color: '#ef4444' },
  'Family Insurance': { icon: Users,      color: '#10b981' },
  'Travel Insurance': { icon: Plane,      color: '#8b5cf6' },
  'SIP':              { icon: TrendingUp,  color: '#f97316' },
};

function PlansDropdown({ session, onClose }) {
  const userData  = session ? getUserData(session.email) : null;
  const userPlans = userData?.plans || [];

  if (!session) return (
    <div className="nav-drop__empty">
      <User size={36} color="var(--border)" />
      <p>Login to view your plans</p>
      <button className="nav-drop__cta" onClick={() => { navigate('/login'); onClose(); }}>
        Login / Register
      </button>
    </div>
  );

  if (userPlans.length === 0) return (
    <div className="nav-drop__empty">
      <Shield size={36} color="var(--border)" />
      <p>No active plans yet</p>
      <button className="nav-drop__cta" onClick={() => { navigate('/'); onClose(); }}>
        Browse Plans
      </button>
    </div>
  );

  return (
    <>
      {[...userPlans].reverse().slice(0, 5).map((plan) => {
        const meta  = PLAN_META[plan.type] || { icon: Shield, color: '#6366f1' };
        const PIcon = meta.icon;
        return (
          <div key={plan.id} className="nav-drop__plan" onClick={() => { navigate('/plans'); onClose(); }} style={{ cursor: 'pointer' }}>
            <span className="nav-drop__plan-icon" style={{ background: meta.color + '18' }}>
              <PIcon size={15} color={meta.color} />
            </span>
            <div className="nav-drop__plan-info">
              <span className="nav-drop__plan-name">{plan.type}</span>
              <span className="nav-drop__plan-meta">{plan.premium} · {new Date(plan.purchasedAt).toLocaleDateString('en-IN')}</span>
            </div>
            <StatusBadge status={plan.status} />
          </div>
        );
      })}
      <button className="nav-drop__footer-link" onClick={() => { navigate('/plans'); onClose(); }}>
        View All Plans →
      </button>
    </>
  );
}

export default function Navbar({ session, onLogout, currentPath }) {
  const [plansOpen,  setPlansOpen]  = useState(false);
  const [userOpen,   setUserOpen]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const plansRef = useRef();
  const userRef  = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (plansRef.current && !plansRef.current.contains(e.target)) setPlansOpen(false);
      if (userRef.current  && !userRef.current.contains(e.target))  setUserOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const go = (path) => { navigate(path); setMobileOpen(false); setPlansOpen(false); setUserOpen(false); };
  const isActive = (p) => currentPath === p;

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        {/* Brand */}
        <button className="navbar__brand" onClick={() => go('/')}>
          <ShieldCheck size={24} color="var(--brand)" />
          <span className="navbar__logo">InsureNow</span>
        </button>

        {/* Desktop Links */}
        <div className="navbar__links">
          {/* Plans Dropdown */}
          <div ref={plansRef} className="nav-drop__root">
            <button
              className={`navbar__link ${plansOpen ? 'navbar__link--active' : ''}`}
              onClick={() => { if (session) { go('/plans'); } else setPlansOpen(!plansOpen); }}
            >
              Plans
              <ChevronDown size={13} className={`nav-chevron ${plansOpen ? 'nav-chevron--open' : ''}`} onClick={(e) => { e.stopPropagation(); setPlansOpen(!plansOpen); }} />
            </button>
            {plansOpen && (
              <div className="nav-drop">
                <p className="nav-drop__heading">Your Active Plans</p>
                <PlansDropdown session={session} onClose={() => setPlansOpen(false)} />
              </div>
            )}
          </div>

          <button className={`navbar__link ${isActive('/calculator') ? 'navbar__link--active' : ''}`} onClick={() => go('/calculator')}>
            <Calculator size={14} /> Calculator
          </button>
          <button className={`navbar__link ${isActive('/claims') ? 'navbar__link--active' : ''}`} onClick={() => go('/claims')}>
            <FileText size={14} /> Claims
          </button>
          <button className={`navbar__link ${isActive('/about') ? 'navbar__link--active' : ''}`} onClick={() => go('/about')}>
            <Info size={14} /> About
          </button>
        </div>

        {/* Right */}
        <div className="navbar__right">
          <button className="navbar__quote-btn" onClick={() => go('/get-quote')}>
            <Phone size={13} /> Get Quote
          </button>

          {session ? (
            <div ref={userRef} className="nav-drop__root">
              <button className="navbar__user-btn" onClick={() => setUserOpen(!userOpen)}>
                <span className="navbar__avatar">{session.name.charAt(0).toUpperCase()}</span>
                <span className="navbar__user-name">{session.name.split(' ')[0]}</span>
                <ChevronDown size={12} />
              </button>
              {userOpen && (
                <div className="nav-drop nav-drop--right">
                  <div className="nav-drop__user-info">
                    <strong>{session.name}</strong>
                    <span>{session.email}</span>
                  </div>
                  <button className="nav-drop__action" onClick={() => go('/claims')}>
                    <FileText size={14} color="var(--brand)" /> My Claims
                  </button>
                  <button className="nav-drop__action nav-drop__action--danger" onClick={() => { onLogout(); setUserOpen(false); }}>
                    <LogOut size={14} color="var(--danger)" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="navbar__login-btn" onClick={() => go('/login')}>
              <User size={14} /> Login
            </button>
          )}

          <button className="navbar__hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="navbar__mobile">
          {[
            { label: 'Plans', path: '/' },
            { label: 'Calculator', path: '/calculator' },
            { label: 'Claims', path: '/claims' },
            { label: 'About', path: '/about' },
            { label: 'Get Quote', path: '/get-quote' },
          ].map((item) => (
            <button key={item.path} className="navbar__mobile-link" onClick={() => go(item.path)}>
              {item.label}
            </button>
          ))}
          {session
            ? <button className="navbar__mobile-link navbar__mobile-link--danger" onClick={() => { onLogout(); setMobileOpen(false); }}>Sign Out</button>
            : <button className="navbar__mobile-link navbar__mobile-link--brand" onClick={() => go('/login')}>Login / Register</button>
          }
        </div>
      )}
    </nav>
  );
}
