import { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  Check,
  ChevronDown,
  Clock3,
  HeartHandshake,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from "lucide-react";
import AppointmentPage from "./pages/AppointmentPage";

const phone = "+1 (301) 762-1660";
const phoneLink = "tel:+13017621660";
const address = "16073-16065 Frederick Rd, Rockville, MD 20855";
const mapLink =
  "https://www.google.com/maps/search/?api=1&query=16065+Frederick+Rd+Rockville+MD+20855";

const services = [
  { icon: Wrench, name: "Auto repair", detail: "Diagnostics, engine, electrical & more" },
  { icon: ShieldCheck, name: "Brake service", detail: "Brake inspections, repairs & replacement" },
  { icon: CarFront, name: "Tires & alignment", detail: "Tire sales, rotations & wheel alignment" },
  { icon: Clock3, name: "Maintenance", detail: "Oil changes and preventive care" },
];

const reviews = [
  {
    quote:
      "They are so dedicated to their clients. Efficient, honest, and care about your car maintenance. Could not recommend more!",
    name: "Emily B.",
  },
  {
    quote:
      "I went there for a flat tire. Honest people, reasonable price, great service. In and out in 20 minutes.",
    name: "Omri S.",
  },
  {
    quote:
      "This company showed up for me like family. The owner was extremely nice after I was stranded and went above and beyond.",
    name: "Enn T.",
  },
];

const faqs = [
  {
    question: "Do I need an appointment, or do you accept walk-ins?",
    answer:
      "Walk-ins are always welcome. You can also send an appointment request online and our team will follow up to confirm availability.",
  },
  {
    question: "Do you offer same-day service?",
    answer:
      "Many services can be completed the same day depending on availability and the type of repair. Call us or send a request to check.",
  },
  {
    question: "Do you service all makes and models?",
    answer:
      "Yes. Our team works on domestic and foreign vehicles, including older vehicles and newer models.",
  },
  {
    question: "What tire offers are available?",
    answer:
      "Purchase new tires and receive free lifetime rotations. Ask our team for details and eligibility.",
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="topline">
        <div className="site-container flex flex-wrap items-center justify-between gap-2 py-2 text-xs font-semibold tracking-wide text-white/85">
          <span>Rockville’s neighborhood auto repair &amp; tire center</span>
          <a className="inline-flex items-center gap-2 hover:text-white" href={phoneLink}>
            <Phone size={14} /> {phone}
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="site-container flex h-[76px] items-center justify-between">
          <Link className="brand-lockup" to="/" aria-label="Midway Tire & Auto Center home">
            <span className="brand-mark"><Wrench size={21} strokeWidth={2.5} /></span>
            <span>
              <span className="block text-[15px] font-black leading-tight tracking-tight text-ink">
                MIDWAY TIRE
              </span>
              <span className="block text-[10px] font-bold tracking-[0.21em] text-slate-500">
                &amp; AUTO CENTER
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-bold text-slate-600 lg:flex">
            <a className="nav-link" href="/#services">Services</a>
            <a className="nav-link" href="/#about">Why Midway</a>
            <a className="nav-link" href="/#reviews">Reviews</a>
            <a className="nav-link" href="/#contact">Contact</a>
          </nav>
          <div className="hidden lg:block">
            <Link className="button button-primary button-small" to="/appointment">
              Request an appointment <ArrowRight size={16} />
            </Link>
          </div>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-ink lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-menu lg:hidden">
            {[
              ["Services", "/#services"],
              ["Why Midway", "/#about"],
              ["Reviews", "/#reviews"],
              ["Contact", "/#contact"],
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <Link className="button button-primary mt-2" to="/appointment" onClick={() => setMenuOpen(false)}>
              Request an appointment <ArrowRight size={16} />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link className="brand-lockup" to="/">
            <span className="brand-mark brand-mark-light"><Wrench size={20} /></span>
            <span>
              <span className="block text-[15px] font-black leading-tight text-white">MIDWAY TIRE</span>
              <span className="block text-[10px] font-bold tracking-[0.21em] text-slate-400">&amp; AUTO CENTER</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            Honest auto repair, tires, and maintenance for Rockville, Maryland and the surrounding community.
          </p>
        </div>
        <div>
          <h2 className="footer-heading">Visit the shop</h2>
          <a className="footer-link" href={mapLink} rel="noreferrer" target="_blank"><MapPin size={16} />{address}</a>
          <div className="footer-link"><Clock3 size={16} /><span>Mon–Fri 8 AM–6 PM<br />Sat 8 AM–3 PM · Sun closed</span></div>
        </div>
        <div>
          <h2 className="footer-heading">Get in touch</h2>
          <a className="footer-link" href={phoneLink}><Phone size={16} />{phone}</a>
          <Link className="footer-link" to="/appointment"><CalendarDays size={16} />Request an appointment</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-wrap justify-between gap-2 py-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Midway Tire &amp; Auto Center</span>
          <span>Get the dealership repairs without the dealership cost.</span>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="site-container relative z-10 grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-[1.2fr_.8fr] lg:py-24">
          <div className="max-w-3xl">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Your local Rockville auto experts</div>
            <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-[70px]">
              The right repair.<br /><span className="text-citrus">The right price.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Reliable auto repair and tires from people who treat you like a neighbor. Get back on the road with confidence.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link className="button button-accent" to="/appointment">Request an appointment <ArrowRight size={17} /></Link>
              <a className="button button-ghost" href={phoneLink}><Phone size={17} /> Call {phone}</a>
            </div>
            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/90">
              <span className="inline-flex items-center gap-2"><BadgeCheck className="text-citrus" size={17} /> ASE-certified technicians</span>
              <span className="inline-flex items-center gap-2"><Clock3 className="text-citrus" size={17} /> Same-day service available</span>
            </div>
          </div>
          <div className="hero-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-citrus">The Midway difference</p>
                <h2 className="mt-3 text-2xl font-black leading-tight text-white">Good people.<br />Good work. Fair price.</h2>
              </div>
              <div className="rounded-full bg-citrus p-3 text-ink"><HeartHandshake size={23} /></div>
            </div>
            <div className="mt-8 space-y-4">
              {["Family-owned and community trusted", "Repairs explained in plain language", "All makes, models, and tire sizes"].map((item) => (
                <div className="flex items-center gap-3 text-sm font-medium text-slate-200" key={item}>
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-citrus"><Check size={14} /></span>{item}
                </div>
              ))}
            </div>
            <a className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-citrus hover:gap-3" href="#services">
              Explore our services <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="offer-band" aria-label="Current offers">
        <div className="site-container grid divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="offer-item"><span className="offer-number">10%</span><p><strong>Brake service</strong><br />off labor</p></div>
          <div className="offer-item"><span className="offer-number">15%</span><p><strong>Cooling system service</strong><br />off labor</p></div>
          <div className="offer-item"><span className="offer-number">FREE</span><p><strong>Lifetime tire rotations</strong><br />with tire purchase</p></div>
        </div>
      </section>

      <section className="section-pad" id="services">
        <div className="site-container">
          <div className="section-heading">
            <p className="eyebrow">One shop. Every mile.</p>
            <h2>Service that keeps you <span className="text-blue">moving.</span></h2>
            <p>From routine maintenance to the repair you didn’t see coming, our team is ready to help.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, name, detail }) => (
              <article className="service-card" key={name}>
                <div className="service-icon"><Icon size={23} /></div>
                <h3>{name}</h3>
                <p>{detail}</p>
                <Link aria-label={`Request ${name}`} className="service-arrow" to="/appointment"><ArrowRight size={18} /></Link>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-slate-50 p-6 text-center sm:p-8">
            <p className="text-sm font-bold text-slate-600">Need something else? We offer diagnostics, transmission work, suspension &amp; steering, exhaust, and more.</p>
            <Link className="button button-dark mt-5" to="/appointment">Tell us what your car needs <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="why-section" id="about">
        <div className="site-container grid gap-12 py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:py-24">
          <div>
            <p className="eyebrow eyebrow-light">Care you can count on</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">Auto care that feels a little more <span className="text-citrus">human.</span></h2>
            <p className="mt-5 max-w-lg leading-7 text-slate-300">For over 20 years, Rockville drivers have trusted our team for straight answers, quality work, and value that makes sense.</p>
            <Link className="button button-accent mt-8" to="/appointment">Meet your neighborhood shop <ArrowRight size={16} /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: Star, title: "4.7 Google rating", copy: "A local shop built on customer trust." },
              { icon: Wrench, title: "ASE-certified team", copy: "Skilled technicians who care about the details." },
              { icon: Clock3, title: "Same-day service", copy: "Available for many services, based on schedule." },
              { icon: HeartHandshake, title: "Here for the community", copy: "Family-owned, neighbor-approved service." },
            ].map(({ icon: Icon, title, copy }) => (
              <div className="trust-card" key={title}>
                <Icon className="text-citrus" size={22} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white" id="reviews">
        <div className="site-container">
          <div className="section-heading">
            <p className="eyebrow">Real words from local drivers</p>
            <h2>Neighbors come back. <span className="text-blue">That says a lot.</span></h2>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-sm font-extrabold text-ink">
              <span className="text-amber-500">★★★★★</span> 4.7 Google rating
            </div>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {reviews.map((review) => (
              <article className="review-card" key={review.name}>
                <div className="flex gap-1 text-amber-500" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star fill="currentColor" key={i} size={15} />)}</div>
                <blockquote>“{review.quote}”</blockquote>
                <p className="mt-5 text-sm font-extrabold text-ink">{review.name}</p>
                <p className="mt-1 text-xs font-semibold text-slate-400">Local customer</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="site-container grid gap-10 py-20 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="mt-3 text-4xl font-black leading-tight tracking-tight text-ink">A few things you might be wondering.</h2>
            <p className="mt-4 leading-7 text-slate-600">Still have questions? We’re happy to help—give our friendly team a call.</p>
            <a className="button button-dark mt-6" href={phoneLink}><Phone size={16} /> Call {phone}</a>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}<ChevronDown size={18} /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="site-container grid gap-8 py-16 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow eyebrow-light">We’re right around the corner</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">Let’s get you back on the road.</h2>
            <p className="mt-3 text-slate-300">{address} · Mon–Fri 8 AM–6 PM · Sat 8 AM–3 PM</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="button button-accent" href={mapLink} rel="noreferrer" target="_blank"><MapPin size={17} /> Get directions</a>
            <Link className="button button-ghost" to="/appointment">Request an appointment <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/form.html" element={<AppointmentPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </div>
  );
}
