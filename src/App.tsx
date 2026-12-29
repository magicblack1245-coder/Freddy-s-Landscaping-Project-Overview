import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  Droplets,
  Flower2,
  Hammer,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkles,
  Sprout,
  TreePine,
  X,
} from 'lucide-react';

const images = {
  hero: 'https://images.pexels.com/photos/8134748/pexels-photo-8134748.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  patio: 'https://images.pexels.com/photos/10855255/pexels-photo-10855255.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pavers: 'https://images.pexels.com/photos/37785078/pexels-photo-37785078.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  garden: 'https://images.pexels.com/photos/38843820/pexels-photo-38843820.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  rocks: 'https://images.pexels.com/photos/40909530/pexels-photo-40909530.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  plants: 'https://images.pexels.com/photos/7998634/pexels-photo-7998634.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  stone: 'https://images.pexels.com/photos/39583955/pexels-photo-39583955.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  patioDetail: 'https://images.pexels.com/photos/17366756/pexels-photo-17366756.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  outdoor: 'https://images.pexels.com/photos/38188641/pexels-photo-38188641.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  greenery: 'https://images.pexels.com/photos/7998639/pexels-photo-7998639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our work', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

type Icon = typeof Leaf;
type Service = { title: string; description: string; image: string; icon: Icon; slug: string };

const services: Service[] = [
  { title: 'Artificial grass', description: 'A clean, enduring green space designed for more living and less upkeep.', image: images.hero, icon: Sprout, slug: 'artificial-grass' },
  { title: 'Paver work', description: 'Thoughtful patios, walkways, and hardscapes that bring structure outdoors.', image: images.pavers, icon: Hammer, slug: 'paver-work' },
  { title: 'Stone & rock work', description: 'Natural textures and grounded details that give a landscape its character.', image: images.rocks, icon: Sparkles, slug: 'stone-rock-work' },
  { title: 'Tree removal', description: 'Careful removal that opens up your property and improves its usability.', image: images.garden, icon: TreePine, slug: 'tree-removal' },
  { title: 'Irrigation systems', description: 'Efficient watering solutions that help every part of your yard thrive.', image: images.greenery, icon: Droplets, slug: 'irrigation' },
  { title: 'Yard cleaning', description: 'A fresh start for outdoor spaces with a clear, orderly finish.', image: images.outdoor, icon: Scissors, slug: 'yard-cleaning' },
  { title: 'Landscape design', description: 'Cohesive outdoor concepts shaped around your property and your lifestyle.', image: images.patio, icon: Ruler, slug: 'landscape-design' },
  { title: 'Plants & shrubs', description: 'Layered greenery and planting details that make a yard feel complete.', image: images.plants, icon: Flower2, slug: 'plants-shrubs' },
];

const faqs = [
  { question: 'What areas do you serve?', answer: 'Freddy’s Landscaping serves Las Vegas and surrounding Nevada communities, including Winchester.' },
  { question: 'Can I request more than one service?', answer: 'Absolutely. Tell us what you have in mind and we can discuss a combination of services for your property.' },
  { question: 'How do I get a quote?', answer: 'Call Fredy at 702-816-6218 or share your project details through the quote form. We will use the information to start a conversation about your yard.' },
  { question: 'Do you work on residential properties?', answer: 'Yes. Our services are designed for residential outdoor spaces, from smaller yard refreshes to complete landscape improvements.' },
];

const serviceDetails = [
  { ...services[0], intro: 'Enhance your outdoor space with artificial grass that offers a clean, green appearance without the regular mowing and lawn maintenance associated with natural grass.', bullets: ['Consistent green appearance', 'Reduced routine lawn maintenance', 'Suitable for different outdoor layouts', 'Clean and attractive lawn spaces'] },
  { ...services[1], intro: 'Improve your outdoor living areas with attractive paver installations. Pavers add structure, functionality, and visual appeal to patios, pathways, driveways, and garden spaces.', bullets: ['Patio pavers', 'Garden walkways', 'Outdoor pathways', 'Decorative paved areas'] },
  { ...services[2], intro: 'Add texture and character to your property with decorative stonework and rock landscaping that complements your overall landscape design.', bullets: ['Decorative rock installation', 'Landscape stone features', 'Garden rock arrangements', 'Stone borders'] },
  { ...services[3], intro: 'Remove unwanted trees to improve the appearance, accessibility, and usable space around your property.', bullets: ['Unwanted tree removal', 'Yard space improvement', 'Removal of obstructive trees', 'Outdoor property cleanup'] },
  { ...services[4], intro: 'Keep your landscape properly watered with irrigation solutions designed to support plants, shrubs, and outdoor greenery.', bullets: ['Irrigation system installation', 'Garden watering solutions', 'Irrigation layout planning', 'Landscape watering improvements'] },
  { ...services[5], intro: 'Give your outdoor property a fresh appearance with yard cleaning and outdoor cleanup services.', bullets: ['General yard cleanup', 'Debris removal', 'Overgrown yard cleanup', 'Landscaping preparation'] },
  { ...services[6], intro: 'Create a personalized outdoor environment that complements your property. Bring together greenery, hardscaping, and decorative features for a cohesive space.', bullets: ['Custom garden layouts', 'Artificial grass designs', 'Paver combinations', 'Plants and shrubs'] },
  { ...services[7], intro: 'Bring natural beauty and greenery to your property with plants and shrubs that complement your outdoor landscape.', bullets: ['Plant installation', 'Shrub installation', 'Garden greenery', 'Decorative plant arrangements'] },
];

const galleryItems = [
  { title: 'Green living', category: 'Artificial grass', image: images.hero, size: 'tall' },
  { title: 'Patio, reimagined', category: 'Paver work', image: images.patio, size: 'wide' },
  { title: 'Garden layers', category: 'Landscape design', image: images.garden, size: 'standard' },
  { title: 'Stone texture', category: 'Stone & rock work', image: images.stone, size: 'standard' },
  { title: 'A place to gather', category: 'Paver work', image: images.outdoor, size: 'tall' },
  { title: 'Desert planting', category: 'Landscape design', image: images.rocks, size: 'standard' },
  { title: 'Finishing details', category: 'Yard cleaning', image: images.patioDetail, size: 'wide' },
  { title: 'Fresh growth', category: 'Irrigation', image: images.plants, size: 'standard' },
];

function navigate(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function Logo() {
  return (
    <button className="brand" onClick={() => navigate('/')} aria-label="Freddy's Landscaping home">
      <span className="brand-mark"><img src="/logo-transparent.png" alt="" /></span>
      <span className="brand-name">Freddy’s<small>Landscaping</small></span>
    </button>
  );
}

function Header({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setMenuOpen(false), [path]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container top-strip">
        <a href="tel:+17028166218"><Phone size={12} /> 702-816-6218</a>
        <span><MapPin size={12} /> Las Vegas & surrounding areas</span>
      </div>
      <div className="container header-inner">
        <Logo />
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => <button key={item.path} className={path === item.path ? 'active' : ''} onClick={() => navigate(item.path)}>{item.label}</button>)}
          <a className="nav-phone" href="tel:+17028166218"><Phone size={15} /> Call Fredy</a>
        </nav>
        <div className="header-actions">
          <a className="icon-button" href="tel:+17028166218" aria-label="Call Fredy"><Phone size={16} /></a>
          <button className="button button-small button-dark header-quote" onClick={() => navigate('/contact')}>Get a quote</button>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <Logo />
        <button className="footer-tagline" onClick={() => navigate('/contact')}>Quality & care in every outdoor detail <ArrowUpRight size={20} /></button>
      </div>
      <div className="container footer-grid">
        <div><p className="footer-label">Start a project</p><p className="footer-copy">Tell us what you have in mind for your yard.</p><Button onClick={() => navigate('/contact')}>Get a free quote <ArrowUpRight size={15} /></Button></div>
        <div><p className="footer-label">Our contacts</p><p className="footer-copy">Las Vegas, Nevada<br />Serving Winchester and surrounding areas</p><a href="tel:+17028166218" className="footer-call"><Phone size={18} /> 702-816-6218</a></div>
        <div><p className="footer-label">Useful links</p>{navItems.map((item) => <button className="footer-link" key={item.path} onClick={() => navigate(item.path)}>{item.label}</button>)}</div>
        <div><p className="footer-label">Our services</p>{services.map((service) => <button className="footer-link" key={service.slug} onClick={() => navigate('/services')}>{service.title}</button>)}</div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Freddy’s Landscaping. All rights reserved.</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a><button onClick={() => navigate('/privacy')}>Privacy policy</button></div>
    </footer>
  );
}

function Loader() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const timeout = window.setTimeout(() => setLoading(false), 1000); return () => window.clearTimeout(timeout); }, []);
  if (!loading) return null;
  return <div className="loader" aria-label="Loading Freddy's Landscaping"><div className="loader-ring"><span></span><span></span><img src="/logo-transparent.png" alt="" /></div><p>Shaping spaces <i>with care</i></p></div>;
}

function PageIntro({ eyebrow, title, description, word, image = images.garden }: { eyebrow: string; title: string; description: string; word: string; image?: string }) {
  return <section className="page-intro" style={{ backgroundImage: `linear-gradient(90deg, rgba(8, 30, 38, .93), rgba(35, 107, 57, .35)), url(${image})` }}><span className="giant-word" aria-hidden="true">{word}</span><div className="container page-intro-content"><p className="eyebrow light">{eyebrow}</p><h1>{title}</h1><p className="intro-copy">{description}</p></div></section>;
}

function Button({ children, onClick, variant = 'gold', href }: { children: React.ReactNode; onClick?: () => void; variant?: 'gold' | 'outline' | 'dark'; href?: string }) {
  const className = `button button-${variant}`;
  return href ? <a href={href} className={className}>{children}</a> : <button onClick={onClick} className={className}>{children}</button>;
}

function SectionHeading({ eyebrow, title, copy, light = false, align = 'left' }: { eyebrow: string; title: string; copy?: string; light?: boolean; align?: 'left' | 'center' }) {
  return <div className={`section-heading ${light ? 'light' : ''} align-${align}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function ServiceCard({ service }: { service: Service }) {
  const IconComponent = service.icon;
  return <article className="service-card"><div className="service-image"><img src={service.image} alt={`${service.title} landscaping`} loading="lazy" /><span className="service-icon"><IconComponent size={22} /></span></div><div className="service-card-body"><h3>{service.title}</h3><p>{service.description}</p><button onClick={() => navigate('/services')} className="text-link">Explore service <ArrowUpRight size={15} /></button></div></article>;
}

function FAQ({ items = faqs, dark = false }: { items?: { question: string; answer: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return <div className={`faq-list ${dark ? 'dark' : ''}`}>{items.map((item, index) => <div className={`faq-item ${open === index ? 'open' : ''}`} key={item.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{item.question}</span><ChevronDown size={18} /></button>{open === index && <p>{item.answer}</p>}</div>)}</div>;
}

const highlights = [
  { label: 'Designed around your home', icon: Ruler },
  { label: 'A thoughtful range of services', icon: Sprout },
  { label: 'Care in every finishing touch', icon: ShieldCheck },
  { label: 'Local to Las Vegas', icon: MapPin },
];

function ServiceRows() {
  const [active, setActive] = useState(1);
  return <div className="service-rows">{services.map((service, index) => {
    const IconComponent = service.icon;
    return <article className={`service-row ${active === index ? 'active' : ''}`} key={service.slug} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
      <img src={service.image} alt="" loading="lazy" />
      <div><h3><IconComponent size={15} /> {service.title}</h3><p>{service.description}</p></div>
      <button className="row-button" onClick={() => navigate('/services')} aria-label={`Read more about ${service.title}`}>Read more</button>
    </article>;
  })}</div>;
}

function QuestionBand() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => track.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  return <section className="question-band" aria-label="Common questions">
    <div className="question-shape">
      <div className="question-track" ref={track}>{faqs.map((item) => <article className="question-card" key={item.question}><h3><Quote size={15} /> {item.question}</h3><p>{item.answer}</p><a href="tel:+17028166218"><span><Phone size={14} /></span><strong>Ask Fredy<small>702-816-6218</small></strong></a></article>)}</div>
      <div className="question-controls"><button onClick={() => scroll(-1)} aria-label="Previous questions"><ChevronLeft size={16} /></button><button onClick={() => scroll(1)} aria-label="Next questions"><ChevronRight size={16} /></button></div>
      <span className="giant-word" aria-hidden="true">good to know</span>
    </div>
  </section>;
}

function Home() {
  const panels = [
    { word: 'one', tag: 'Our point of view', title: 'The details are what make a place feel like yours.', link: 'More about Freddy’s', path: '/about', image: images.patio, alt: 'Modern landscaped patio with greenery' },
    { word: 'two', tag: 'A little inspiration', title: 'Good spaces invite you to stay awhile.', link: 'View our work', path: '/gallery', image: images.outdoor, alt: 'Outdoor living space' },
  ];
  return <>
    <section className="hero" style={{ backgroundImage: `linear-gradient(100deg, rgba(8, 30, 38, .92) 0%, rgba(16, 66, 48, .7) 45%, rgba(35, 107, 57, .15) 100%), url(${images.hero})` }}>
      <div className="container hero-content">
        <div className="hero-text"><h1>Make room for<br />the good life.</h1><p>Landscapes designed for living well. Freddy’s Landscaping brings thoughtful design, enduring materials, and a careful touch to homes across Las Vegas.</p></div>
        <button className="hero-card" onClick={() => navigate('/gallery')}><img src={images.patioDetail} alt="" /><span>See our work <ArrowUpRight size={14} /></span></button>
        <button className="hero-circle" onClick={() => navigate('/contact')}>Start your project <ArrowUpRight size={18} /></button>
        <span className="hero-status"><span className="status-dot"></span> Taking on new projects</span>
      </div>
      <span className="giant-word hero-word" aria-hidden="true">green<br />spaces</span>
    </section>

    <section className="section intro-section"><div className="container">
      <SectionHeading eyebrow="What we do" title="Everything your outdoor space needs." align="center" />
      <div className="highlight-cards">{[services[0], services[1], services[2]].map((service, index) => <article className="highlight-card" key={service.slug}>
        <img src={service.image} alt={`${service.title} landscaping`} loading="lazy" />
        <span className="pill">{['Low maintenance', 'Built to last', 'Natural texture'][index]}</span>
        <div><h3>{service.title}</h3><p>{service.description}</p><button className="square-arrow" onClick={() => navigate('/services')} aria-label={`Explore ${service.title}`}><ArrowRight size={15} /></button></div>
      </article>)}</div>
    </div></section>

    <section className="section services-showcase">
      <div className="word-stage" aria-hidden="true"><span className="giant-word">services</span>{['Lawn care', 'Hardscaping', 'Irrigation', 'Clean-up'].map((tag) => <span className="float-tag" key={tag}>{tag}</span>)}</div>
      <div className="container narrow-list"><h2>From a low-maintenance lawn to a complete landscape refresh.</h2><ServiceRows /></div>
    </section>

    <section className="panel-section container">{panels.map((panel) => <article className="photo-panel" key={panel.word}>
      <img src={panel.image} alt={panel.alt} loading="lazy" />
      <span className="giant-word" aria-hidden="true">{panel.word}</span>
      <div className="glass-box"><span className="pill">{panel.tag}</span><h3>{panel.title}</h3><button onClick={() => navigate(panel.path)}>{panel.link} <ArrowRight size={14} /></button></div>
    </article>)}</section>

    <ul className="highlight-strip container">{highlights.map(({ label, icon: IconComponent }) => <li key={label}><IconComponent size={22} /> {label}</li>)}</ul>

    <section className="section work-preview"><div className="container">
      <SectionHeading eyebrow="Our work" title="Outdoor ideas made to be lived in." align="center" />
      <div className="work-cards">{[galleryItems[2], galleryItems[1], galleryItems[3]].map((item) => <button className="work-card" key={item.title} onClick={() => navigate('/gallery')}><img src={item.image} alt="" loading="lazy" /><span><strong>{item.title}</strong><small>{item.category}</small></span></button>)}</div>
      <Button variant="dark" onClick={() => navigate('/gallery')}>View all work</Button>
    </div></section>

    <QuestionBand />
  </>;
}

function About() {
  return <><PageIntro word="about" eyebrow="A local point of view" title="Creating outdoor spaces worth enjoying." description="Freddy’s Landscaping provides thoughtful landscaping and outdoor improvement services throughout Las Vegas and surrounding areas. Our focus is simple: make outside feel better." image={images.patio} /><section className="section about-story"><div className="container about-story-grid"><div className="story-sticky"><p className="eyebrow">The Freddy’s approach</p><h2>Your outdoor space, our focus.</h2><span className="story-number">/ 01</span></div><div className="story-copy"><p className="lead">A well-designed yard changes the way a property feels and the way a day unfolds.</p><p>Whether you are looking to install artificial grass, add decorative pavers, improve a garden, install irrigation, or clear the way for something new, we offer a considered range of services to help move your ideas forward.</p><p>Based in Las Vegas, Freddy’s Landscaping serves customers across the surrounding area, including Winchester. Every project starts with a conversation about what your space could become.</p><Button onClick={() => navigate('/contact')}>Talk about your project <ArrowUpRight size={16} /></Button></div></div></section><section className="section approach-section"><div className="container"><SectionHeading eyebrow="What we bring" title="Practical work. Natural character." align="center" /><div className="approach-grid">{[{ icon: Sprout, title: 'Lawn & greenery', text: 'Artificial grass, plants, shrubs, and the living layers that make a space feel alive.' }, { icon: Hammer, title: 'Hardscape details', text: 'Pavers, stone, rock, and the grounded elements that give a yard a clear shape.' }, { icon: Droplets, title: 'Care & clarity', text: 'Irrigation, cleanup, and removal work that keeps your property moving in the right direction.' }].map(({ icon: IconComponent, title, text }, i) => <div className="approach-card" key={title}><span className="approach-index">0{i + 1}</span><IconComponent size={27} /><h3>{title}</h3><p>{text}</p></div>)}</div></div></section><section className="section steps-section"><div className="container"><div className="steps-heading"><SectionHeading eyebrow="Our approach" title="From your ideas to a better outdoor space." /></div><div className="steps-grid">{[['01', 'Discuss your vision', 'Tell us what you want to improve or create.'], ['02', 'Plan your project', 'Talk through the services and details your property needs.'], ['03', 'Transform your space', 'Move forward with an outdoor space that feels like yours.']].map(([number, title, text]) => <div className="step" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section><section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Questions" title="Good work starts with clarity." /><FAQ items={faqs.slice(0, 3)} /></div></section><CtaBand /></>;
}

function Services() {
  return <><PageIntro word="services" eyebrow="A considered range of services" title="Complete landscaping & outdoor improvement." description="Explore the services that help bring more beauty, function, and ease to outdoor spaces in Las Vegas." image={images.rocks} /><section className="service-details-section">{serviceDetails.map((service, index) => <article className={`service-detail ${index % 2 ? 'reverse' : ''}`} key={service.slug}><div className="service-detail-image"><img src={service.image} alt={`${service.title} service`} loading="lazy" /><span>0{index + 1}</span></div><div className="service-detail-content"><p className="eyebrow">{service.title}</p><h2>{service.title === 'Landscape design' ? 'A landscape with a point of view.' : `${service.title.charAt(0).toUpperCase() + service.title.slice(1)} with intention.`}</h2><p>{service.intro}</p><ul>{service.bullets.map((bullet) => <li key={bullet}><CircleCheck size={17} /> {bullet}</li>)}</ul><Button variant="dark" onClick={() => navigate('/contact')}>Request a quote <ArrowUpRight size={16} /></Button></div></article>)}</section><section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Questions" title="Before you get started." /><FAQ /></div></section><CtaBand /></>;
}

function Gallery() {
  const categories = ['All projects', ...Array.from(new Set(galleryItems.map((item) => item.category)))];
  const [active, setActive] = useState('All projects');
  const [selected, setSelected] = useState<number | null>(null);
  const filtered = useMemo(() => active === 'All projects' ? galleryItems : galleryItems.filter((item) => item.category === active), [active]);
  const selectedItem = selected === null ? null : filtered[selected];
  return <><PageIntro word="our work" eyebrow="Ideas for outside" title="Beautiful landscapes. Thoughtful details." description="A collection of textures, planting, and outdoor spaces to inspire your next project." image={images.outdoor} /><section className="section gallery-section"><div className="container"><div className="gallery-toolbar"><div className="filter-tabs" role="tablist">{categories.map((category) => <button key={category} className={active === category ? 'active' : ''} onClick={() => { setActive(category); setSelected(null); }}>{category}</button>)}</div><p>{filtered.length} spaces</p></div><div className="gallery-grid">{filtered.map((item, index) => <button className={`gallery-item ${item.size}`} key={`${item.title}-${active}`} onClick={() => setSelected(index)}><img src={item.image} alt={item.title} loading="lazy" /><span className="gallery-overlay"><small>{item.category}</small><strong>{item.title}</strong><ArrowUpRight size={20} /></span></button>)}</div></div></section>{selectedItem && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedItem.title} onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image"><X /></button><button className="lightbox-arrow left" onClick={(event) => { event.stopPropagation(); setSelected((selected! - 1 + filtered.length) % filtered.length); }} aria-label="Previous image"><ChevronLeft /></button><img src={selectedItem.image} alt={selectedItem.title} onClick={(event) => event.stopPropagation()} /><button className="lightbox-arrow right" onClick={(event) => { event.stopPropagation(); setSelected((selected! + 1) % filtered.length); }} aria-label="Next image"><ChevronRight /></button><div className="lightbox-caption"><span>{selectedItem.category}</span><strong>{selectedItem.title}</strong></div></div>}<CtaBand /></>;
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };
  return <><PageIntro word="contact" eyebrow="Let’s make a plan" title="Let’s create something beautiful." description="Ready to upgrade your yard or transform your outdoor space? Tell us a little about your project and we’ll start the conversation." image={images.patioDetail} /><section className="section contact-section"><div className="container contact-grid"><div className="contact-details"><SectionHeading eyebrow="Get in touch" title="Your outdoor space is worth talking about." copy="Share a few details below, or call Fredy directly. We serve Las Vegas and surrounding areas, including Winchester." /><div className="contact-list"><a href="tel:+17028166218"><span><Phone size={19} /></span><div><small>Phone</small><strong>702-816-6218</strong></div><ArrowUpRight size={17} /></a><div><span><MapPin size={19} /></span><div><small>Based in</small><strong>Las Vegas, Nevada</strong></div></div><div><span><Clock3 size={19} /></span><div><small>Service area</small><strong>Las Vegas & surrounding areas</strong></div></div></div></div><div className="quote-form-wrap">{submitted ? <div className="form-success"><div className="success-icon"><Phone size={24} /></div><p className="eyebrow">One last step</p><h2>Please call Fredy to send your request.</h2><p>This website does not have a business inbox connected yet, so your details were not sent online. Call Fredy at <a href="tel:+17028166218">702-816-6218</a> to share your project directly.</p><button className="text-link" onClick={() => setSubmitted(false)}>Return to the form <ArrowRight size={15} /></button></div> : <form onSubmit={handleSubmit} className="quote-form"><p className="eyebrow">Project details</p><h2>Tell us what you’re imagining.</h2><div className="form-row"><label>Full name<input required name="name" placeholder="Your name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="702-000-0000" /></label></div><div className="form-row"><label>Email address<input required name="email" type="email" placeholder="you@email.com" /></label><label>City / area<input required name="city" placeholder="Las Vegas" /></label></div><label>Service needed<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug}>{service.title}</option>)}<option>Multiple services</option><option>Other</option></select></label><label>Tell us about the project<textarea required name="message" rows={5} placeholder="A little about your yard, goals, and timing..."></textarea></label><div className="form-foot"><label className="checkbox-label"><input type="checkbox" name="permission" /> <span>It’s okay to contact me about this project.</span></label><button className="button button-gold" type="submit">Submit request <ArrowUpRight size={16} /></button></div></form>}</div></div></section><section className="map-section"><div className="map-copy"><p className="eyebrow light">Where we work</p><h2>Rooted in Las Vegas.</h2><p>Serving Las Vegas, Winchester, and surrounding Nevada communities.</p></div><iframe title="Map of Las Vegas, Nevada" loading="lazy" src="https://www.google.com/maps?q=Las+Vegas,+NV&output=embed"></iframe></section><section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Questions" title="Before you send your request." /><FAQ items={faqs.slice(1)} /></div></section></>;
}

function Privacy() {
  return <><PageIntro word="privacy" eyebrow="The fine print" title="Privacy policy." description="A simple overview of how Freddy’s Landscaping handles information shared through this website." image={images.garden} /><section className="section policy-section"><div className="narrow-content"><p className="eyebrow">Last updated December 2026</p><h2>Your information, handled with care.</h2><p>This website is provided to help you learn about Freddy’s Landscaping and request a conversation about landscaping services in Las Vegas and nearby communities.</p><h3>Information you choose to share</h3><p>If you use the quote form, you may share your name, phone number, email address, service interests, and project details. This information is used to respond to your request and discuss your project.</p><h3>How we use this website</h3><p>We do not sell personal information. We may use basic website information to keep the site secure and understand which pages are useful to visitors.</p><h3>Questions</h3><p>If you have questions about this policy, please call <a href="tel:+17028166218">702-816-6218</a>.</p></div></section></>;
}

function CtaBand() {
  return <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">Ready when you are</p><h2>Let’s talk about your outdoor space.</h2></div><div className="cta-actions"><Button onClick={() => navigate('/contact')}>Get a free quote <ArrowUpRight size={17} /></Button><a className="button button-outline-dark" href="tel:+17028166218"><Phone size={16} /> Call Fredy</a></div></div></section>;
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => { const onPopState = () => setPath(window.location.pathname); window.addEventListener('popstate', onPopState); return () => window.removeEventListener('popstate', onPopState); }, []);
  useEffect(() => {
    const pageMeta: Record<string, { title: string; description: string }> = {
      '/': { title: 'Freddy’s Landscaping | Las Vegas Outdoor Services', description: 'Thoughtful landscaping, artificial grass, paver work, rock work, irrigation, and yard improvements in Las Vegas, Nevada.' },
      '/about': { title: 'About Freddy’s Landscaping | Las Vegas, NV', description: 'Learn about Freddy’s Landscaping and our thoughtful approach to outdoor spaces in Las Vegas and surrounding areas.' },
      '/services': { title: 'Landscaping Services | Freddy’s Landscaping', description: 'Explore artificial grass, paver work, stone, tree removal, irrigation, yard cleaning, landscape design, and planting services.' },
      '/gallery': { title: 'Our Work | Freddy’s Landscaping Las Vegas', description: 'Explore landscape ideas, outdoor improvements, planting details, pavers, stone, and green spaces inspired by Freddy’s Landscaping.' },
      '/contact': { title: 'Get a Landscaping Quote | Freddy’s Landscaping', description: 'Contact Freddy’s Landscaping for a landscaping quote in Las Vegas, Winchester, and surrounding Nevada communities.' },
      '/privacy': { title: 'Privacy Policy | Freddy’s Landscaping', description: 'Read the privacy policy for Freddy’s Landscaping.' },
    };
    const meta = pageMeta[path] ?? pageMeta['/'];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [path]);
  const page = path === '/about' ? <About /> : path === '/services' ? <Services /> : path === '/gallery' ? <Gallery /> : path === '/contact' ? <Contact /> : path === '/privacy' ? <Privacy /> : <Home />;
  return <><Loader /><Header path={path} /><main>{page}</main><Footer /><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUpRight size={18} /></button></>;
}

export default App;
