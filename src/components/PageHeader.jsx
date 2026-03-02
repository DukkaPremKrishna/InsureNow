import { ArrowLeft } from 'lucide-react';
import { navigate } from '../hooks/useRouter';
import './PageHeader.css';

export default function PageHeader({ icon: Icon, title, subtitle, gradient, backTo = '/' }) {
  return (
    <div className="page-header" style={{ background: gradient }}>
      <button className="page-header__back" onClick={() => navigate(backTo)}>
        <ArrowLeft size={15} /> Back
      </button>
      <div className="page-header__content">
        <div className="page-header__icon">
          {Icon && <Icon size={28} />}
        </div>
        <div>
          <h1 className="page-header__title">{title}</h1>
          {subtitle && <p className="page-header__sub">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
