import { useState } from 'react';
import {
  Shield, Car, Bike, HeartPulse, Users, Plane, TrendingUp,
  CheckCircle, IndianRupee, ShoppingCart, Lock, AlertCircle,
} from 'lucide-react';
import { addPlanToUser } from '../utils/auth';
import { navigate } from '../hooks/useRouter';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import Button from '../components/Button';
import './InsurancePage.css';

/* ── Config ─────────────────────────────────────────────────────────────── */
const CONFIG = {
  'Term Insurance': {
    icon: Shield, color: '#6366f1',
    gradient: 'linear-gradient(135deg,#4f46e5,#6366f1,#818cf8)',
    desc: "Secure your family's financial future with a high-cover term plan.",
    fields: [
      { name:'name',        label:'Full Name',             type:'text',   placeholder:'Enter your full name'             },
      { name:'dob',         label:'Date of Birth',         type:'date'                                                  },
      { name:'gender',      label:'Gender',                type:'select', options:['Male','Female','Other']              },
      { name:'smoker',      label:'Do you smoke?',         type:'select', options:['No','Yes']                           },
      { name:'income',      label:'Annual Income (₹)',     type:'number', placeholder:'Enter your annual income'         },
      { name:'coverAmount', label:'Cover Amount (₹)',      type:'number', placeholder:'Enter desired cover amount'       },
      { name:'tenure',      label:'Policy Tenure (years)', type:'number', placeholder:'Enter policy duration in years'   },
    ],
    calculate: (d) => {
      const base    = parseInt(d.coverAmount||1000000);
      const income  = parseInt(d.income||600000);
      const tenure  = parseInt(d.tenure||20);
      const sMult   = d.smoker==='Yes' ? 1.4 : 1;
      const premium = Math.round((base*0.004*sMult)/12);
      return {
        title:'Your Term Insurance Quote',
        items:[
          { label:'Sum Assured',       value:`₹${base.toLocaleString('en-IN')}` },
          { label:'Monthly Premium',   value:`₹${premium.toLocaleString('en-IN')}` },
          { label:'Annual Premium',    value:`₹${(premium*12).toLocaleString('en-IN')}` },
          { label:'Policy Term',       value:`${tenure} years` },
          { label:'Recommended Cover', value:`₹${(income*15).toLocaleString('en-IN')} (15x income)` },
          { label:'Tax Benefit',       value:'Up to ₹1.5L under Sec 80C' },
        ],
        tips:['Higher cover = lower per-unit cost','Buy early for lower premiums', d.smoker==='Yes'?'Quitting smoking can save 30% premium':'Non-smoker discount applied ✓'],
      };
    },
  },
  'Car Insurance': {
    icon: Car, color: '#3b82f6',
    gradient: 'linear-gradient(135deg,#1d4ed8,#3b82f6,#60a5fa)',
    desc: 'Comprehensive car insurance for peace of mind on every drive.',
    fields: [
      { name:'name',     label:'Full Name',              type:'text',   placeholder:'Enter your full name'          },
      { name:'carModel', label:'Car Model',              type:'text',   placeholder:'Enter your car model'          },
      { name:'year',     label:'Year of Manufacture',    type:'number', placeholder:'Enter manufacturing year'      },
      { name:'fuelType', label:'Fuel Type',              type:'select', options:['Petrol','Diesel','CNG','Electric'] },
      { name:'idv',      label:'IDV – Insured Value (₹)',type:'number', placeholder:'Enter your car\'s current value'},
      { name:'ncb',      label:'No Claim Bonus',         type:'select', options:['0%','20%','25%','35%','45%','50%']},
      { name:'addons',   label:'Add-on Coverage',        type:'select', options:['None','Zero Dep','Engine Protection','Roadside Assistance']},
    ],
    calculate: (d) => {
      const idv     = parseInt(d.idv||700000);
      const ncbPct  = parseInt((d.ncb||'0%').replace('%',''))/100;
      const addon   = { None:0,'Zero Dep':3000,'Engine Protection':2000,'Roadside Assistance':1500 }[d.addons]||0;
      const od      = Math.round(idv*0.028);
      const tp      = 2094;
      const disc    = Math.round(od*ncbPct);
      const total   = od+tp-disc+addon;
      return {
        title:'Car Insurance Premium Breakdown',
        items:[
          { label:'IDV (Market Value)',    value:`₹${idv.toLocaleString('en-IN')}` },
          { label:'Own Damage Premium',    value:`₹${od.toLocaleString('en-IN')}` },
          { label:'Third Party Premium',   value:`₹${tp.toLocaleString('en-IN')}` },
          { label:'NCB Discount',          value:`-₹${disc.toLocaleString('en-IN')}` },
          { label:'Add-on Cost',           value:`₹${addon.toLocaleString('en-IN')}` },
          { label:'Total Annual Premium',  value:`₹${total.toLocaleString('en-IN')}` },
        ],
        tips:['Zero Dep is ideal for cars under 5 years','NCB grows every claim-free year','Comprehensive beats third party for newer cars'],
      };
    },
  },
  'Bike Insurance': {
    icon: Bike, color: '#f59e0b',
    gradient: 'linear-gradient(135deg,#d97706,#f59e0b,#fbbf24)',
    desc: 'Protect your two-wheeler with the right bike insurance plan.',
    fields: [
      { name:'name',      label:'Full Name',           type:'text',   placeholder:'Enter your full name'      },
      { name:'bikeModel', label:'Bike Model',          type:'text',   placeholder:'Enter your bike model'     },
      { name:'year',      label:'Year of Manufacture', type:'number', placeholder:'Enter manufacturing year'  },
      { name:'cc',        label:'Engine Capacity',     type:'select', options:['Up to 75cc','75cc-150cc','150cc-350cc','Above 350cc'] },
      { name:'idv',       label:'IDV (₹)',             type:'number', placeholder:'Enter your bike\'s current value' },
      { name:'ncb',       label:'No Claim Bonus',      type:'select', options:['0%','20%','25%','35%','45%','50%'] },
    ],
    calculate: (d) => {
      const idv    = parseInt(d.idv||180000);
      const ncbPct = parseInt((d.ncb||'0%').replace('%',''))/100;
      const tpMap  = {'Up to 75cc':538,'75cc-150cc':714,'150cc-350cc':1366,'Above 350cc':2804};
      const tp     = tpMap[d.cc]||714;
      const od     = Math.round(idv*0.02);
      const disc   = Math.round(od*ncbPct);
      const total  = od+tp-disc;
      return {
        title:'Bike Insurance Premium Breakdown',
        items:[
          { label:'IDV',                  value:`₹${idv.toLocaleString('en-IN')}` },
          { label:'Own Damage Premium',   value:`₹${od.toLocaleString('en-IN')}` },
          { label:'Third Party Premium',  value:`₹${tp.toLocaleString('en-IN')}` },
          { label:'NCB Discount',         value:`-₹${disc.toLocaleString('en-IN')}` },
          { label:'Total Annual Premium', value:`₹${total.toLocaleString('en-IN')}` },
        ],
        tips:['Bike insurance is legally mandatory in India','Higher IDV = better claim settlement','Keep NCB by not filing small claims'],
      };
    },
  },
  'Health Insurance': {
    icon: HeartPulse, color: '#ef4444',
    gradient: 'linear-gradient(135deg,#b91c1c,#ef4444,#f87171)',
    desc: 'Protect yourself and your family from rising medical costs.',
    fields: [
      { name:'name',        label:'Full Name',         type:'text',   placeholder:'Enter your full name'     },
      { name:'age',         label:'Your Age',          type:'number', placeholder:'Enter your age'           },
      { name:'gender',      label:'Gender',            type:'select', options:['Male','Female','Other']       },
      { name:'members',     label:'Members to Cover',  type:'select', options:['Self','Self + Spouse','Self + Spouse + 1 Child','Self + Spouse + 2 Children','Family Floater (4+)'] },
      { name:'sumInsured',  label:'Sum Insured (₹)',   type:'select', options:['300000','500000','1000000','1500000','2000000'] },
      { name:'preExisting', label:'Pre-existing Conditions', type:'select', options:['None','Diabetes','Hypertension','Heart Disease','Both Diabetes & BP'] },
    ],
    calculate: (d) => {
      const si   = parseInt(d.sumInsured||500000);
      const age  = parseInt(d.age||30);
      const mMap = {'Self':1,'Self + Spouse':1.7,'Self + Spouse + 1 Child':2.1,'Self + Spouse + 2 Children':2.4,'Family Floater (4+)':2.8};
      const pMap = {'None':1,'Diabetes':1.25,'Hypertension':1.2,'Heart Disease':1.4,'Both Diabetes & BP':1.5};
      const aMul = age<35?1:age<45?1.3:age<55?1.7:2.2;
      const ann  = Math.round(si*0.025*aMul*(mMap[d.members]||1)*(pMap[d.preExisting]||1));
      return {
        title:'Health Insurance Quote',
        items:[
          { label:'Sum Insured',     value:`₹${si.toLocaleString('en-IN')}` },
          { label:'Annual Premium',  value:`₹${ann.toLocaleString('en-IN')}` },
          { label:'Monthly Premium', value:`₹${Math.round(ann/12).toLocaleString('en-IN')}` },
          { label:'Members Covered', value:d.members||'Self' },
          { label:'Network Hospitals', value:'5,000+ Cashless Hospitals' },
          { label:'Tax Benefit',     value:'Up to ₹25,000 under Sec 80D' },
        ],
        tips:['Buy early — premiums rise steeply with age','Family floater is cost-effective for families', d.preExisting!=='None'?'Pre-existing conditions covered after 2-4 yr waiting period':'No pre-existing conditions — you get the best rates! ✓'],
      };
    },
  },
  'Family Insurance': {
    icon: Users, color: '#10b981',
    gradient: 'linear-gradient(135deg,#065f46,#10b981,#34d399)',
    desc: 'One plan to protect your entire family\'s health and life needs.',
    fields: [
      { name:'name',        label:'Primary Applicant Name', type:'text',   placeholder:'Enter your full name'             },
      { name:'selfAge',     label:'Your Age',               type:'number', placeholder:'Enter your age'                   },
      { name:'spouseAge',   label:'Spouse Age',             type:'number', placeholder:'Enter spouse age'                  },
      { name:'children',    label:'Number of Children',     type:'select', options:['0','1','2','3+']                      },
      { name:'parents',     label:'Include Parents?',       type:'select', options:['No','Yes (1 parent)','Yes (Both parents)'] },
      { name:'coverAmount', label:'Family Cover Amount (₹)',type:'select', options:['500000','1000000','2000000','5000000'] },
    ],
    calculate: (d) => {
      const cover  = parseInt(d.coverAmount||1000000);
      const age    = parseInt(d.selfAge||35);
      const cMap   = {'0':1,'1':1.2,'2':1.4,'3+':1.6};
      const pMap   = {'No':1,'Yes (1 parent)':1.5,'Yes (Both parents)':2};
      const aMul   = age<40?1:age<50?1.4:1.8;
      const premium = Math.round(cover*0.03*aMul*(cMap[d.children]||1)*(pMap[d.parents]||1));
      return {
        title:'Family Insurance Quote',
        items:[
          { label:'Total Family Cover', value:`₹${cover.toLocaleString('en-IN')}` },
          { label:'Annual Premium',     value:`₹${premium.toLocaleString('en-IN')}` },
          { label:'Monthly Premium',    value:`₹${Math.round(premium/12).toLocaleString('en-IN')}` },
          { label:'Members Covered',    value:`You, Spouse${d.children!=='0'?`, ${d.children} child(ren)`:''} ${d.parents!=='No'?`, ${d.parents}`:''}` },
          { label:'Cashless Network',   value:'10,000+ Hospitals' },
          { label:'Tax Benefit',        value:'Up to ₹50,000 under Sec 80D' },
        ],
        tips:['Floater plans share sum insured across family','Adding parents increases premium substantially','Review coverage annually as your family grows'],
      };
    },
  },
  'Travel Insurance': {
    icon: Plane, color: '#8b5cf6',
    gradient: 'linear-gradient(135deg,#6d28d9,#8b5cf6,#a78bfa)',
    desc: 'Travel worry-free with comprehensive international & domestic coverage.',
    fields: [
      { name:'name',        label:'Traveler Name',            type:'text',   placeholder:'Enter your full name'          },
      { name:'destination', label:'Destination Type',         type:'select', options:['Domestic','South-East Asia','Europe/UK','USA/Canada','Worldwide'] },
      { name:'duration',    label:'Trip Duration (days)',     type:'number', placeholder:'Enter number of travel days'   },
      { name:'travelers',   label:'Number of Travelers',      type:'number', placeholder:'Enter total traveler count'    },
      { name:'coverType',   label:'Coverage Type',            type:'select', options:['Basic','Standard','Comprehensive'] },
      { name:'age',         label:"Oldest Traveler's Age",    type:'number', placeholder:'Enter oldest traveler\'s age'  },
    ],
    calculate: (d) => {
      const days   = parseInt(d.duration||14);
      const count  = parseInt(d.travelers||1);
      const age    = parseInt(d.age||35);
      const dMap   = {'Domestic':30,'South-East Asia':80,'Europe/UK':150,'USA/Canada':200,'Worldwide':250};
      const cMap   = {'Basic':1,'Standard':1.5,'Comprehensive':2};
      const aMul   = age<40?1:age<60?1.4:2;
      const total  = Math.round((dMap[d.destination]||80)*days*count*(cMap[d.coverType]||1)*aMul/30);
      const medCov = d.destination==='USA/Canada'?'₹1.5 Crore':d.destination==='Domestic'?'₹2 Lakh':'₹75 Lakh';
      return {
        title:'Travel Insurance Quote',
        items:[
          { label:'Total Premium',       value:`₹${total.toLocaleString('en-IN')}` },
          { label:'Trip Duration',       value:`${days} days` },
          { label:'Travelers Covered',   value:`${count} person(s)` },
          { label:'Medical Cover',       value:medCov },
          { label:'Trip Cancellation',   value:d.coverType==='Comprehensive'?'Included':'Not included' },
          { label:'Baggage Loss',        value:d.coverType==='Basic'?'₹10,000':'₹25,000' },
        ],
        tips:['Always declare pre-existing conditions when buying','US/Canada plans provide highest medical cover','Comprehensive plans include cancellation & delays'],
      };
    },
  },
  'SIP': {
    icon: TrendingUp, color: '#f97316',
    gradient: 'linear-gradient(135deg,#c2410c,#f97316,#fb923c)',
    desc: "Grow your wealth systematically. India's smartest investment habit.",
    fields: [
      { name:'name',          label:'Your Name',              type:'text',   placeholder:'Enter your full name'            },
      { name:'monthlyAmount', label:'Monthly SIP Amount (₹)', type:'number', placeholder:'Enter your monthly investment'   },
      { name:'duration',      label:'Duration (years)',        type:'number', placeholder:'Enter investment duration'       },
      { name:'expectedReturn',label:'Expected Annual Return %',type:'number', placeholder:'Enter expected annual return %'  },
      { name:'goal',          label:'Investment Goal',         type:'select', options:['Retirement','Child Education','Home Purchase','Wealth Creation','Emergency Fund'] },
      { name:'riskProfile',   label:'Risk Profile',           type:'select', options:['Conservative (Debt)','Moderate (Balanced)','Aggressive (Equity)'] },
    ],
    calculate: (d) => {
      const p  = parseFloat(d.monthlyAmount||10000);
      const n  = parseFloat(d.duration||15)*12;
      const r  = parseFloat(d.expectedReturn||12)/100/12;
      const fv = Math.round(p*((Math.pow(1+r,n)-1)/r)*(1+r));
      const inv = Math.round(p*n);
      const funds = {'Conservative (Debt)':'HDFC Corporate Bond / SBI Magnum Gilt','Moderate (Balanced)':'ICICI Balanced Advantage / Mirae Hybrid','Aggressive (Equity)':'Axis Bluechip / Mirae Asset Large Cap'};
      return {
        title:'SIP Calculator Results',
        items:[
          { label:'Monthly SIP',        value:`₹${p.toLocaleString('en-IN')}` },
          { label:'Total Invested',     value:`₹${inv.toLocaleString('en-IN')}` },
          { label:'Estimated Returns',  value:`₹${(fv-inv).toLocaleString('en-IN')}` },
          { label:'Corpus at Maturity', value:`₹${fv.toLocaleString('en-IN')}` },
          { label:'Return Multiplier',  value:`${(fv/inv).toFixed(2)}x your investment` },
          { label:'Suggested Funds',    value:funds[d.riskProfile]||'Consult an advisor' },
        ],
        tips:['Start early — compounding rewards patience','Step-up SIP 10% annually for a much larger corpus','SIP smoothens market volatility — stay the course'],
      };
    },
  },
};

/* ── Component ───────────────────────────────────────────────────────────── */
export default function InsurancePage({ type, session }) {
  const [formData,  setFormData]  = useState({});
  const [result,    setResult]    = useState(null);
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [planBought,setPlanBought]= useState(false);

  const cfg = CONFIG[type];
  if (!cfg) return <div style={{padding:40}}>Unknown insurance type: <b>{type}</b></div>;

  const Icon = cfg.icon;

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p)   => ({ ...p, [e.target.name]: '' }));
  };

  const handleGetQuote = () => {
    const newErrors = {};
    cfg.fields.forEach((f) => {
      if (f.type !== 'select' && !formData[f.name]) newErrors[f.name] = 'This field is required';
    });
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }
    setResult(cfg.calculate(formData));
    setSubmitted(true);
    setTimeout(() => document.getElementById('ins-result')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleBuy = () => {
    const annualItem = result.items.find((i) => i.label.toLowerCase().includes('annual'));
    const premium    = annualItem?.value || result.items[1]?.value || 'N/A';
    addPlanToUser(session.email, { type, premium });
    setPlanBought(true);
  };

  return (
    <div className="ins-page page-enter">
      <PageHeader
        icon={Icon}
        title={type}
        subtitle={cfg.desc}
        gradient={cfg.gradient}
      />

      <div className="ins-page__body">
        {/* Form Card */}
        <div className="ins-card-form">
          <h2 className="ins-card-form__title">Enter Your Details</h2>
          <p className="ins-card-form__sub">Fill in the details below to get your personalised quote instantly.</p>

          <div className="ins-card-form__grid">
            {cfg.fields.map((field) => (
              <FormField
                key={field.name}
                {...field}
                value={formData[field.name] || ''}
                onChange={handleChange}
                error={errors[field.name]}
                required={field.type !== 'select'}
              />
            ))}
          </div>

          <div className="ins-card-form__actions">
            <Button size="lg" icon={IndianRupee} onClick={handleGetQuote} color={cfg.color}>
              Get Quote Instantly
            </Button>
            {submitted && (
              <Button variant="ghost" onClick={() => { setFormData({}); setResult(null); setSubmitted(false); setErrors({}); setPlanBought(false); }}>
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Result Card */}
        {result && (
          <div id="ins-result" className="ins-result" style={{ '--ins-color': cfg.color }}>
            <div className="ins-result__header">
              <CheckCircle size={26} color={cfg.color} />
              <h2 className="ins-result__title" style={{ color: cfg.color }}>{result.title}</h2>
            </div>

            <div className="ins-result__grid">
              {result.items.map((item, i) => (
                <div key={i} className={`ins-result__item ${i===result.items.length-1?'ins-result__item--highlight':''}`}>
                  <span className="ins-result__label">{item.label}</span>
                  <span className="ins-result__value" style={{ color: cfg.color }}>{item.value}</span>
                </div>
              ))}
            </div>

            <div className="ins-result__tips">
              <h4 className="ins-result__tips-title">💡 Smart Tips</h4>
              {result.tips.map((tip, i) => (
                <div key={i} className="ins-result__tip">
                  <CheckCircle size={13} color={cfg.color} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{tip}</span>
                </div>
              ))}
            </div>

            <p className="ins-result__disclaimer">
              * Estimated quote for reference purposes only. Actual premiums may vary. Consult an advisor.
            </p>

            {planBought ? (
              <div className="ins-result__bought">
                <CheckCircle size={20} color="var(--success)" />
                <div>
                  <strong>Thank You for Chooseing this Plan</strong>
                </div>
              </div>
            ) : session ? (
              <Button size="lg" icon={ShoppingCart} color={cfg.color} onClick={handleBuy}>
                Buy This Plan
              </Button>
            ) : (
              <Button size="lg" icon={Lock} variant="ghost" onClick={() => navigate('/login')}>
                Login to Buy This Plan
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
