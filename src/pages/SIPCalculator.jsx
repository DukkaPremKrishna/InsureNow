import { useState } from 'react';
import { TrendingUp, IndianRupee, Calendar, RefreshCw, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './SIPCalculator.css';

const fmt = (n) => '₹' + Number(Math.round(n)).toLocaleString('en-IN');
const yrs = (n) => `${n} yr${n > 1 ? 's' : ''}`;

// ── Fund Plans ────────────────────────────────────────────────────────────
const DIRECT_FUNDS = [
  {
    name: 'Mirae Asset Large Cap Fund – Direct',
    category: 'Large Cap Equity',
    return1y: '18.4%',
    return3y: '14.2%',
    return5y: '16.8%',
    risk: 'Moderate',
    minSip: '₹1,000',
    rating: '5★',
    color: '#6366f1',
  },
  {
    name: 'Axis Bluechip Fund – Direct',
    category: 'Large Cap Equity',
    return1y: '16.9%',
    return3y: '13.1%',
    return5y: '15.4%',
    risk: 'Moderate',
    minSip: '₹500',
    rating: '5★',
    color: '#3b82f6',
  },
  {
    name: 'Parag Parikh Flexi Cap Fund – Direct',
    category: 'Flexi Cap',
    return1y: '22.3%',
    return3y: '17.8%',
    return5y: '19.2%',
    risk: 'Moderately High',
    minSip: '₹1,000',
    rating: '5★',
    color: '#8b5cf6',
  },
  {
    name: 'HDFC Corporate Bond Fund – Direct',
    category: 'Debt – Corporate Bond',
    return1y: '7.8%',
    return3y: '6.9%',
    return5y: '7.4%',
    risk: 'Low to Moderate',
    minSip: '₹100',
    rating: '4★',
    color: '#10b981',
  },
  {
    name: 'ICICI Prudential Balanced Advantage – Direct',
    category: 'Balanced / Hybrid',
    return1y: '14.2%',
    return3y: '11.8%',
    return5y: '13.1%',
    risk: 'Moderate',
    minSip: '₹100',
    rating: '4★',
    color: '#f59e0b',
  },
];

const INDIRECT_FUNDS = [
  {
    name: 'SBI Bluechip Fund – Regular',
    category: 'Large Cap Equity',
    return1y: '16.1%',
    return3y: '12.3%',
    return5y: '14.6%',
    risk: 'Moderate',
    minSip: '₹500',
    rating: '4★',
    color: '#6366f1',
    expense: '1.48%',
  },
  {
    name: 'Mirae Asset Emerging Bluechip – Regular',
    category: 'Large & Mid Cap',
    return1y: '20.8%',
    return3y: '15.6%',
    return5y: '17.3%',
    risk: 'High',
    minSip: '₹1,000',
    rating: '5★',
    color: '#ef4444',
    expense: '1.63%',
  },
  {
    name: 'HDFC Balanced Advantage Fund – Regular',
    category: 'Balanced / Hybrid',
    return1y: '13.4%',
    return3y: '11.2%',
    return5y: '12.6%',
    risk: 'Moderate',
    minSip: '₹100',
    rating: '4★',
    color: '#10b981',
    expense: '1.72%',
  },
  {
    name: 'SBI Magnum Gilt Fund – Regular',
    category: 'Debt – Gilt',
    return1y: '8.2%',
    return3y: '7.4%',
    return5y: '7.9%',
    risk: 'Low',
    minSip: '₹500',
    rating: '4★',
    color: '#f97316',
    expense: '0.96%',
  },
];

const RISK_COLOR = {
  'Low': '#10b981',
  'Low to Moderate': '#10b981',
  'Moderate': '#f59e0b',
  'Moderately High': '#f97316',
  'High': '#ef4444',
};

function FundCard({ fund, isDirect }) {
  return (
    <div className="fund-card">
      <div className="fund-card__top">
        <div className="fund-card__dot" style={{ background: fund.color }} />
        <div className="fund-card__info">
          <p className="fund-card__name">{fund.name}</p>
          <span className="fund-card__cat">{fund.category}</span>
        </div>
        <span className="fund-card__rating">{fund.rating}</span>
      </div>
      <div className="fund-card__returns">
        <div className="fund-card__ret">
          <span className="fund-card__ret-val" style={{ color: fund.color }}>{fund.return1y}</span>
          <span className="fund-card__ret-label">1Y Return</span>
        </div>
        <div className="fund-card__ret">
          <span className="fund-card__ret-val" style={{ color: fund.color }}>{fund.return3y}</span>
          <span className="fund-card__ret-label">3Y Return</span>
        </div>
        <div className="fund-card__ret">
          <span className="fund-card__ret-val" style={{ color: fund.color }}>{fund.return5y}</span>
          <span className="fund-card__ret-label">5Y Return</span>
        </div>
      </div>
      <div className="fund-card__footer">
        <span className="fund-card__risk" style={{ color: RISK_COLOR[fund.risk] || '#f59e0b' }}>
          ● {fund.risk} Risk
        </span>
        <span className="fund-card__minsip">Min SIP: {fund.minSip}</span>
        {!isDirect && fund.expense && (
          <span className="fund-card__expense">Expense: {fund.expense}</span>
        )}
        {isDirect && (
          <span className="fund-card__direct-badge">Direct Plan</span>
        )}
      </div>
    </div>
  );
}

function ReturnBar({ rate, setRate }) {
  return (
    <div className="sip-return-bar">
      <div className="sip-return-bar__header">
        <span className="sip-return-bar__label">Expected Annual Return</span>
        <input
          type="number"
          className="sip-return-bar__input"
          value={rate}
          min={1} max={30}
          onChange={(e) => {
            const v = Math.min(30, Math.max(1, Number(e.target.value)));
            setRate(v);
          }}
        />
        <span className="sip-return-bar__pct">%</span>
      </div>
      <div className="sip-return-bar__track">
        <div
          className="sip-return-bar__fill"
          style={{ width: `${((rate - 1) / 29) * 100}%` }}
        />
      </div>
      <div className="sip-return-bar__ticks">
        {[4, 8, 12, 16, 20, 24, 28].map((v) => (
          <button key={v} className={`sip-return-bar__tick ${rate === v ? 'sip-return-bar__tick--active' : ''}`} onClick={() => setRate(v)}>
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SIPCalculator() {
  const [monthly, setMonthly] = useState(10000);
  const [monthlyRaw, setMonthlyRaw] = useState('10000');
  const [years,   setYears]   = useState(15);
  const [rate,    setRate]    = useState(12);
  const [tab,     setTab]     = useState('direct'); // 'direct' | 'indirect'

  const calc = () => {
    let corpus = 0, invested = 0;
    const m = monthly;
    const r = rate / 100 / 12;
    const n = years * 12;
    corpus = m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    invested = m * n;
    return { corpus: Math.round(corpus), invested: Math.round(invested) };
  };

  const { corpus, invested } = calc();
  const gains   = corpus - invested;
  const gainPct = Math.round((gains / invested) * 100);
  const barPct  = Math.round((invested / corpus) * 100);

  const milestones = [5, 10, 15, 20].filter(y => y <= years + 1).map((y) => {
    const m = monthly;
    const r = rate / 100 / 12;
    const n = Math.min(y, years) * 12;
    const c = m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const inv = m * n;
    return { year: Math.min(y, years), corpus: Math.round(c), invested: Math.round(inv) };
  });

  const handleAmountChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setMonthlyRaw(raw);
    const num = parseInt(raw, 10);
    if (!isNaN(num) && num > 0) setMonthly(num);
  };

  const reset = () => {
    setMonthly(10000);
    setMonthlyRaw('10000');
    setYears(15);
    setRate(12);
  };

  return (
    <div className="sip page-enter">
      <PageHeader
        icon={TrendingUp}
        title="SIP Calculator"
        subtitle="Plan your investments and discover top mutual fund plans"
        gradient="linear-gradient(135deg,#c2410c,#f97316,#fb923c)"
      />

      <div className="sip__body">
        {/* ── Controls ── */}
        <div className="sip__controls sip-card">
          <h3 className="sip-card__title">Investment Parameters</h3>

          {/* Manual amount input */}
          <div className="sip-field">
            <label className="sip-field__label">
              <IndianRupee size={14} /> Monthly SIP Amount
            </label>
            <div className="sip-amount-wrap">
              <span className="sip-amount-prefix">₹</span>
              <input
                type="text"
                className="sip-amount-input"
                value={monthlyRaw}
                onChange={handleAmountChange}
                placeholder="Enter amount"
              />
            </div>
            <div className="sip-amount-chips">
              {[1000, 5000, 10000, 25000, 50000].map((v) => (
                <button
                  key={v}
                  className={`sip-chip ${monthly === v ? 'sip-chip--active' : ''}`}
                  onClick={() => { setMonthly(v); setMonthlyRaw(String(v)); }}
                >
                  ₹{(v / 1000).toFixed(0)}K
                </button>
              ))}
            </div>
          </div>

          {/* Duration slider */}
          <div className="sip-slider">
            <div className="sip-slider__header">
              <span className="sip-slider__label"><Calendar size={14} /> Investment Duration</span>
              <span className="sip-slider__value">{yrs(years)}</span>
            </div>
            <input
              type="range" min={1} max={40} step={1} value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="sip-slider__range"
            />
            <div className="sip-slider__bounds"><span>1 yr</span><span>40 yrs</span></div>
          </div>

          {/* Return % bar */}
          <ReturnBar rate={rate} setRate={setRate} />

          <button className="sip__reset" onClick={reset}>
            <RefreshCw size={13} /> Reset
          </button>
        </div>

        {/* ── Results ── */}
        <div className="sip__results">
          {/* Summary card */}
          <div className="sip-card sip-summary">
            <p className="sip-summary__label">Estimated Corpus after {yrs(years)}</p>
            <p className="sip-summary__corpus">{fmt(corpus)}</p>
            <span className="sip-summary__badge">+{gainPct}% total returns</span>

            <div className="sip-summary__breakdown">
              <div className="sip-summary__row">
                <span className="sip-summary__dot" style={{ background: '#6366f1' }} />
                <div>
                  <div className="sip-summary__blabel">Amount Invested</div>
                  <div className="sip-summary__bval">{fmt(invested)}</div>
                </div>
              </div>
              <div className="sip-summary__row">
                <span className="sip-summary__dot" style={{ background: 'var(--success)' }} />
                <div>
                  <div className="sip-summary__blabel">Estimated Returns</div>
                  <div className="sip-summary__bval" style={{ color: 'var(--success)' }}>{fmt(gains)}</div>
                </div>
              </div>
            </div>

            <div className="sip-bar">
              <div className="sip-bar__invested" style={{ width: `${barPct}%` }} />
              <div className="sip-bar__gains" style={{ width: `${100 - barPct}%` }} />
            </div>
            <div className="sip-bar__labels">
              <span style={{ color: '#6366f1' }}>■ Invested ({barPct}%)</span>
              <span style={{ color: 'var(--success)' }}>■ Returns ({100-barPct}%)</span>
            </div>
          </div>

          {/* Milestones */}
          <div className="sip-card">
            <h3 className="sip-card__title">Growth Milestones</h3>
            <div className="sip-milestones">
              {milestones.map((m) => (
                <div key={m.year} className="sip-milestone">
                  <span className="sip-milestone__yr">{m.year}Y</span>
                  <span className="sip-milestone__corpus">{fmt(m.corpus)}</span>
                  <span className="sip-milestone__invested">Invested: {fmt(m.invested)}</span>
                  <span className="sip-milestone__gain">+{fmt(m.corpus - m.invested)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Fund Plans ── */}
      <div className="sip-funds">
        <div className="sip-funds__header">
          <div>
            <h2 className="sip-funds__title">Recommended Mutual Fund Plans</h2>
            <p className="sip-funds__sub">Based on consistent performance and fund house reputation</p>
          </div>
          <div className="sip-funds__tabs">
            <button className={`sip-tab ${tab === 'direct' ? 'sip-tab--active' : ''}`} onClick={() => setTab('direct')}>
              Direct Plans
            </button>
            <button className={`sip-tab ${tab === 'indirect' ? 'sip-tab--active' : ''}`} onClick={() => setTab('indirect')}>
              Regular Plans
            </button>
          </div>
        </div>

        {tab === 'direct' && (
          <div>
            <div className="sip-funds__note">
              💡 <strong>Direct plans</strong> have no distributor commission — lower expense ratio, higher long-term returns.
            </div>
            <div className="sip-funds__grid">
              {DIRECT_FUNDS.map((f) => <FundCard key={f.name} fund={f} isDirect />)}
            </div>
          </div>
        )}

        {tab === 'indirect' && (
          <div>
            <div className="sip-funds__note sip-funds__note--warn">
              ⚠️ <strong>Regular plans</strong> include distributor commission (higher expense ratio). Ideal if you want advisor-guided investments.
            </div>
            <div className="sip-funds__grid">
              {INDIRECT_FUNDS.map((f) => <FundCard key={f.name} fund={f} isDirect={false} />)}
            </div>
          </div>
        )}

        <p className="sip-funds__disclaimer">
          * Past returns are not indicative of future performance. This is for informational purposes only and not investment advice. Please consult a SEBI-registered financial advisor before investing.
        </p>
      </div>
    </div>
  );
}
