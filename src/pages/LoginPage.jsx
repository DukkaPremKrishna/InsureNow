import { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, ArrowLeft, CheckCircle } from 'lucide-react';
import { loginUser, registerUser } from '../utils/auth';
import { navigate } from '../hooks/useRouter';
import FormField from '../components/FormField';
import Button from '../components/Button';
import './LoginPage.css';

function StatBlock({ num, label }) {
  return (
    <div className="login-stat">
      <span className="login-stat__num">{num}</span>
      <span className="login-stat__label">{label}</span>
    </div>
  );
}

export default function LoginPage({ onAuth }) {
  const [mode,    setMode]    = useState('login');
  const [form,    setForm]    = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleLogin = () => {
    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    const res = loginUser(form.email.trim(), form.password);
    if (!res.success) {
      setError(res.error);
      setLoading(false);
      return;
    }
    // Success — notify App and redirect home
    onAuth();
    navigate('/');
  };

  const handleRegister = () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    const res = registerUser(form.name.trim(), form.email.trim(), form.phone.trim(), form.password);
    if (!res.success) {
      setError(res.error);
      setLoading(false);
      return;
    }
    // Auto-login after register then redirect
    loginUser(form.email.trim(), form.password);
    onAuth();
    navigate('/');
  };

  const handleSubmit = () => {
    if (mode === 'login') handleLogin();
    else handleRegister();
  };

  const switchMode = (m) => {
    setMode(m);
    setError('');
    setLoading(false);
    setForm({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  };

  return (
    <div className="login page-enter">
      {/* Left Panel */}
      <aside className="login__panel">
        <button className="login__back" onClick={() => navigate('/')}>
          <ArrowLeft size={15} /> Back to Home
        </button>
        <div className="login__brand">
          <ShieldCheck size={30} color="#fff" />
          <span>InsureNow</span>
        </div>
        <h2 className="login__panel-title">India's Most Trusted<br />Insurance Platform</h2>
        <p className="login__panel-sub">Compare, buy and manage all your insurance policies in one secure place.</p>
        <div className="login__stats">
          {[['2M+', 'Customers'], ['51+', 'Insurers'], ['₹500Cr+', 'Claims Paid'], ['4.8★', 'Rating']].map(([n, l]) => (
            <StatBlock key={l} num={n} label={l} />
          ))}
        </div>
        <div className="login__features">
          {['Zero spam calls', '100% secure data', 'Instant policy issuance', '24x7 claim support'].map((f) => (
            <span key={f} className="login__feature"><CheckCircle size={14} color="#a5f3fc" /> {f}</span>
          ))}
        </div>
      </aside>

      {/* Right Form */}
      <main className="login__main">
        <div className="login__card">
          {/* Tabs */}
          <div className="login__tabs">
            <button className={`login__tab ${mode === 'login' ? 'login__tab--active' : ''}`} onClick={() => switchMode('login')}>
              Login
            </button>
            <button className={`login__tab ${mode === 'register' ? 'login__tab--active' : ''}`} onClick={() => switchMode('register')}>
              Register
            </button>
          </div>

          <h2 className="login__title">{mode === 'login' ? 'Welcome Back 👋' : 'Create Account 🎉'}</h2>
          <p className="login__sub">
            {mode === 'login' ? 'Sign in to access your policies.' : 'Join InsureNow and protect what matters most.'}
          </p>

          {error && <div className="login__alert login__alert--error">⚠️ {error}</div>}

          <div className="login__form">
            {mode === 'register' && (
              <FormField
                name="name" label="Full Name" required
                placeholder="Enter your full name"
                value={form.name} onChange={handleChange}
              />
            )}

            <FormField
              name="email" type="email" label="Email Address" required
              placeholder="Enter your email address"
              value={form.email} onChange={handleChange}
            />

            {mode === 'register' && (
              <FormField
                name="phone" label="Phone Number" required
                placeholder="Enter your phone number"
                value={form.phone} onChange={handleChange}
              />
            )}

            <div className="login__pwd-wrap">
              <FormField
                name="password" type={showPwd ? 'text' : 'password'} label="Password" required
                placeholder="Enter your password"
                value={form.password} onChange={handleChange}
              />
              <button type="button" className="login__eye" onClick={() => setShowPwd(!showPwd)}>
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            {mode === 'register' && (
              <FormField
                name="confirmPassword" type={showPwd ? 'text' : 'password'} label="Confirm Password" required
                placeholder="Re-enter your password"
                value={form.confirmPassword} onChange={handleChange}
              />
            )}

            <Button fullWidth size="lg" disabled={loading} onClick={handleSubmit}>
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
            </Button>
          </div>

          <p className="login__switch">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <span className="login__switch-link" onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}>
              {mode === 'login' ? 'Register here' : 'Sign in'}
            </span>
          </p>

          <p className="login__disclaimer">
            By continuing you agree to our Terms &amp; Privacy Policy. Data is stored securely on your device.
          </p>
        </div>
      </main>
    </div>
  );
}
