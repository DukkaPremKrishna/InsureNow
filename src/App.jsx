import Navbar from './components/Navbar';
import { useRouter } from './hooks/useRouter';
import { useAuth } from './hooks/useAuth';

// Pages
import Home            from './pages/Home';
import InsurancePage   from './pages/InsurancePage';
import LoginPage       from './pages/LoginPage';
import SIPCalculator   from './pages/SIPCalculator';
import ClaimsPage      from './pages/ClaimsPage';
import PlansDetailPage from './pages/PlansDetailPage';
import AboutPage       from './pages/AboutPage';
import GetQuotePage    from './pages/GetQuotePage';

function NotFound() {
  return (
    <div style={{ textAlign:'center', padding:'100px 24px', fontFamily:'system-ui' }}>
      <h2 style={{ fontSize:28, fontWeight:800, marginBottom:12 }}>404 – Page not found</h2>
      <a href="#/" style={{ color:'var(--brand)', fontWeight:700 }}>← Go back home</a>
    </div>
  );
}

export default function App() {
  const { path }                     = useRouter();
  const { session, refresh, logout } = useAuth();

  const renderPage = () => {
    if (path === '/login')      return <LoginPage onAuth={refresh} />;
    if (path === '/calculator') return <SIPCalculator />;
    if (path === '/claims')     return <ClaimsPage session={session} />;
    if (path === '/plans')      return <PlansDetailPage session={session} />;
    if (path === '/about')      return <AboutPage />;
    if (path === '/get-quote')  return <GetQuotePage session={session} />;
    if (path === '/' || path === '') return <Home session={session} />;

    if (path.startsWith('/insurance/')) {
      const type = decodeURIComponent(path.replace('/insurance/', ''));
      return <InsurancePage type={type} session={session} />;
    }

    return <NotFound />;
  };

  const hideNav = path === '/login';

  return (
    <>
      {!hideNav && (
        <Navbar session={session} onLogout={logout} currentPath={path} />
      )}
      {renderPage()}
    </>
  );
}
