import { useMemo, useState } from 'react';
import { documents, digitalServices, emergencyNumbers, localFacilities, DocCategory } from './data';
import SuggestionForm from './components/SuggestionForm';

type ServiceCategory = 'طاكسي امجدل - العاصمة' | 'حرفيين وخدمات';

interface LocalServiceContact {
  name: string;
  role: string;
  category: ServiceCategory;
  phone: string;
}

const servicesDirectory: LocalServiceContact[] = [
  { name: 'شنفاوي لخضر', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0771011276' },
  { name: 'بن البار بلقاسم', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0668473117' },
  { name: 'بن رزقة احمد', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0778344611' },
  { name: 'ضروة بلقاسم', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0791371271' },
  { name: 'سايحي خليل', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0776978985' },
  { name: 'ريان عبد القادر', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0793433879' },
  { name: 'الواضح قويدر', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0555217983' },
  { name: 'بلبول السعيد', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0672614455' },
  { name: 'شنفاوي احمد', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0551095400' },
  { name: 'التيس تيبوسي', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0798534488' },
  { name: 'شوشة', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0666325907' },
  { name: 'بوشارب علي', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0559721573' },
  { name: 'شنفاوي مبخوت', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0778913986' },
  { name: 'التيس بلقاسم', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0775087115' },
  { name: 'نايلي عمار', role: 'طاكسي امجدل - العاصمة', category: 'طاكسي امجدل - العاصمة', phone: '0773775046' },
];

const navLinks = [
  { href: '#documents', label: 'دليل الوثائق' },
  { href: '#digital', label: 'الخدمات الرقمية' },
  { href: '#emergency', label: 'أرقام الطوارئ' },
  { href: '#transport-crafts', label: 'النقل والحرف' },
  { href: '#facilities', label: 'المرافق المحلية' },
  { href: '#suggestions', label: 'اقتراحاتكم' },
];

const categories: ('الكل' | DocCategory)[] = ['الكل', 'الحالة المدنية', 'الهوية والسفر', 'العدالة', 'العمران', 'الإدارة العامة'];
const serviceCategories: ('الكل' | ServiceCategory)[] = ['الكل', 'طاكسي امجدل - العاصمة', 'حرفيين وخدمات'];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <img src="/favicon.svg" alt="" width={40} height={40} />
          <span>
            <strong>بوابة امجدل</strong>
            <small>خدمات المواطن - ولاية المسيلة</small>
          </span>
        </a>
        <button className="menu-toggle" aria-label="القائمة" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span /><span />
        </button>
        <nav className={`main-nav ${open ? 'open' : ''}`}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState('');
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <span className="badge">ولاية المسيلة · دائرة امجدل</span>
        <h1>بوابة خدمات مواطني <span className="accent">بلدية امجدل</span></h1>
        <p className="lead">كل ما تحتاجه في مكان واحد: الوثائق المطلوبة لكل ملف إداري، روابط الخدمات الرقمية، وأرقام الطوارئ والنقل والحرف.</p>
        <form className="hero-search" onSubmit={(e) => { e.preventDefault(); onSearch(q); document.getElementById('documents')?.scrollIntoView({ behavior: 'smooth' }); }}>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن وثيقة... مثال: شهادة الإقامة، جواز السفر" aria-label="البحث عن وثيقة" />
          <button type="submit" className="btn btn-gold">بحث</button>
        </form>
        <div className="stats">
          <div><strong>{documents.length}</strong><span>وثيقة إدارية</span></div>
          <div><strong>{digitalServices.length}</strong><span>خدمة رقمية</span></div>
          <div><strong>{servicesDirectory.length}</strong><span>رقم نقل وخدمة</span></div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="section-head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
   }
function Documents({ query, setQuery }: { query: string; setQuery: (q: string) => void }) {
  const [cat, setCat] = useState<(typeof categories)[number]>('الكل');
  const [openId, setOpenId] = useState<string | null>(null);
  const filtered = useMemo(() => {
    const q = query.trim();
    return documents.filter((d) => (cat === 'الكل' || d.category === cat) && (!q || d.title.includes(q) || d.requirements.some((r) => r.includes(q)) || d.office.includes(q)));
  }, [cat, query]);

  return (
    <section className="section" id="documents">
      <div className="container">
        <SectionHead kicker="دليل الوثائق الإدارية" title="ما الذي تحتاجه لملفك؟" text="اختر الوثيقة لمعرفة الأوراق المطلوبة، مكان الإيداع، ومدة الإنجاز التقريبية." />
        <div className="doc-toolbar">
          <input type="search" className="doc-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث في الوثائق..." aria-label="ابحث في الوثائق" />
          <div className="chips">
            {categories.map((c) => (<button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>))}
          </div>
        </div>
        <div className="doc-list">
          {filtered.length === 0 && (<p className="empty">لم نجد وثيقة مطابقة. يمكنك <a href="#suggestions">اقتراح إضافتها</a>.</p>)}
          {filtered.map((d) => {
            const isOpen = openId === d.id;
            return (
              <article key={d.id} className={`doc-card ${isOpen ? 'open' : ''}`}>
                <button className="doc-header" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : d.id)}>
                  <span className="doc-cat">{d.category}</span>
                  <h3>{d.title}</h3>
                  <span className="chevron" aria-hidden="true">⌄</span>
                </button>
                {isOpen && (
                  <div className="doc-body">
                    <div className="doc-meta"><span>📍 {d.office}</span><span>⏱️ {d.duration}</span></div>
                    <h4>الوثائق المطلوبة:</h4>
                    <ul>{d.requirements.map((r) => (<li key={r}>{r}</li>))}</ul>
                    {d.note && <p className="doc-note">💡 {d.note}</p>}
                    {d.online && (<a className="btn btn-outline btn-sm" href={d.online.url} target="_blank" rel="noopener noreferrer">{d.online.label} ↗</a>)}
                  </div>
                )}
              </article>
            );
          })}
        </div>
        <p className="disclaimer-inline">⚠️ قد تتغير قائمة الوثائق المطلوبة حسب الحالة أو التعليمات الجديدة، يُرجى التأكد لدى الشباك المعني قبل التنقل.</p>
      </div>
    </section>
  );
}

function Digital() {
  return (
    <section className="section alt" id="digital">
      <div className="container">
        <SectionHead kicker="الخدمات الرقمية" title="أنجز معاملاتك من بيتك" text="روابط مباشرة لأهم المنصات الحكومية الرسمية التي توفر خدمات عن بعد." />
        <div className="grid grid-3">
          {digitalServices.map((s) => (
            <a key={s.title} className="service-card" href={s.url} target="_blank" rel="noopener noreferrer">
              <span className="service-icon" aria-hidden="true">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <span className="service-link">زيارة المنصة ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Emergency() {
  return (
    <section className="section" id="emergency">
      <div className="container">
        <SectionHead kicker="أرقام الطوارئ" title="أرقام تهمّك في الحالات المستعجلة" text="أرقام وطنية مجانية تعمل على مدار الساعة. اضغط على الرقم للاتصال مباشرة من هاتفك." />
        <div className="grid grid-3">
          {emergencyNumbers.map((n) => (
            <a key={n.label} href={`tel:${n.number}`} className={`emergency-card tone-${n.tone}`}>
              <span className="emergency-label">{n.label}</span>
              <strong className="emergency-number">{n.number}</strong>
              <span className="emergency-call">📞 اتصل الآن</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransportAndCrafts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState<(typeof serviceCategories)[number]>('الكل');
  const filteredServices = useMemo(() => {
    const q = searchTerm.trim();
    return servicesDirectory.filter((item) => (selectedCat === 'الكل' || item.category === selectedCat) && (!q || item.name.includes(q) || item.role.includes(q) || item.phone.includes(q)));
  }, [searchTerm, selectedCat]);

  return (
    <section className="section alt" id="transport-crafts">
      <div className="container">
        <SectionHead kicker="دليل النقل والخدمات والحرف" title="أرقام الطاكسي والحرفيين بالبلدية" text="تواصل مباشرة مع سائقي سيارات الأجرة والحرفيين ومقدمي الخدمات في بلدية امجدل بلمسة واحدة." />
        <div className="doc-toolbar">
          <input type="search" className="doc-search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="ابحث بالاسم، المهنة، أو رقم الهاتف..." aria-label="ابحث في دليل النقل والحرف" />
          <div className="chips">
            {serviceCategories.map((c) => (<button key={c} className={`chip ${selectedCat === c ? 'active' : ''}`} onClick={() => setSelectedCat(c)}>{c}</button>))}
          </div>
        </div>
        {filteredServices.length === 0 ? (
          <p className="empty">لا توجد نتائج مطابقة لبحثك حالياً. يمكنك <a href="#suggestions">اقتراح إضافة رقم أو حرفة</a>.</p>
        ) : (
          <div className="grid grid-3">
            {filteredServices.map((item) => (
              <a key={`${item.name}-${item.phone}`} href={`tel:${item.phone}`} className="service-card" style={{ textDecoration: 'none' }}>
                <span className="doc-cat">{item.role}</span>
                <h3 style={{ marginTop: '0.5rem' }}>{item.name}</h3>
                <p style={{ fontWeight: 'bold', fontSize: '1.15rem', direction: 'ltr', textAlign: 'right' }}>{item.phone}</p>
                <span className="service-link">📞 اتصال مباشر</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Facilities() {
  return (
    <section className="section" id="facilities">
      <div className="container">
        <div className="facilities-card">
          <div className="facilities-head">
            <span className="kicker">المرافق المحلية في امجدل</span>
            <h2>المرافق العمومية الأساسية بالبلدية</h2>
            <p>تعرّف على أهم المرافق التي تقدم خدماتها لمواطني امجدل، واعثر على موقعها على الخريطة.</p>
          </div>
          <div className="facilities-grid">
            {localFacilities.map((f) => (
              <div key={f.name} className="facility">
                <span className="facility-icon" aria-hidden="true">{f.icon}</span>
                <div>
                  <h3>{f.name}</h3>
                  <p>{f.description}</p>
                  <a href={`https://google.com{encodeURIComponent(f.mapQuery)}`} target="_blank" rel="noopener noreferrer">🗺️ عرض الموقع على الخريطة</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Suggestions() {
  return (
    <section className="section alt" id="suggestions">
      <div className="container suggestions-inner">
        <div className="suggestions-intro">
          <span className="kicker">الاقتراحات والانشغالات</span>
          <h2>صوتك يساهم في تطوير البوابة</h2>
          <p>هل لديك اقتراح لتحسين الموقع؟ أو لاحظت وثيقة ناقصة أو معلومة تحتاج إلى تحديث؟ راسلنا عبر هذا النموذج وسنعمل على إضافتها.</p>
          <ul className="ticks">
            <li>اقترح خدمة أو قسماً جديداً</li>
            <li>اطرح استفساراً حول ملف إداري</li>
            <li>أضف معلومة مفيدة لسكان امجدل</li>
          </ul>
        </div>
        <div className="form-card"><SuggestionForm /></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <img src="/favicon.svg" alt="" width={36} height={36} />
            <strong>بوابة خدمات مواطني بلدية امجدل</strong>
          </div>
          <p>دليل مبسّط للوثائق الإدارية والخدمات الرقمية وأرقام الطوارئ لفائدة سكان بلدية امجدل - ولاية المسيلة.</p>
        </div>
        <div>
          <h4>روابط سريعة</h4>
          <ul className="footer-links">
            {navLinks.map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}
          </ul>
        </div>
        <div>
          <h4>أرقام سريعة</h4>
          <ul className="footer-links">
            {emergencyNumbers.slice(0, 3).map((n) => (<li key={n.label}><a href={`tel:${n.number}`}>{n.label}: <b>{n.number}</b></a></li>))}
          </ul>
        </div>
      </div>
      <div className="container">
        <p className="footer-notice"><strong>تنويه:</strong> هذه المنصة مبادرة تطوعية من مرزقلال البشير تهدف لتسهيل وصول مواطني بلدية امجدل للمعلومات والخدمات، ولا تُعد موقعاً رسمياً للمجلس الشعبي البلدي.</p>
        <p className="copyright">© {new Date().getFullYear()} بوابة امجدل</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  return (
    <>
      <Header />
      <main>
        <Hero onSearch={setQuery} />
        <Documents query={query} setQuery={setQuery} />
        <Digital />
        <Emergency />
        <TransportAndCrafts />
        <Facilities />
        <Suggestions />
      </main>
      <Footer />
    </>
  );
                                      }
                    
