import { useEffect, useState } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import logoImg from './assets/logo.png';
import { BIZ, SERVICES } from './data.js';
import { waLink } from './lib.js';
import { Home, About, Services, Work, Contact } from './pages.jsx';

const NAV = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/products-services', 'Products & Services'],
  ['/our-work', 'Our Work'],
  ['/contact', 'Contact']
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  const isHomeHero = loc.pathname === '/' && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.08)] py-2.5 sm:py-3 border-b border-black/5'
          : isHomeHero
          ? 'bg-gradient-to-b from-black/85 via-black/40 to-transparent py-3 sm:py-4'
          : 'bg-white py-3 sm:py-4 border-b border-ink/10 shadow-sm'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between">
        {/* Actual Brand Logo with Shield */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          aria-label="Hakimi Glass & Aluminium home"
        >
          <img
            src={logoImg}
            alt="Hakimi Glass Logo"
            className="h-11 sm:h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span
              className={`font-display text-xl sm:text-2xl tracking-[.14em] font-semibold leading-none block ${
                isHomeHero ? 'text-white' : 'text-ink'
              }`}
            >
              HAKIMI<span className="font-sans text-[10px] sm:text-[11px] tracking-[.3em] ml-1.5 opacity-80 font-normal">GLASS</span>
            </span>
            <span
              className={`text-[8px] sm:text-[9px] tracking-[0.25em] uppercase block mt-1 font-medium ${
                isHomeHero ? 'text-amber-300' : 'text-amber-800'
              }`}
            >
              Luxury Glass Installation
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm" aria-label="Main">
          {NAV.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `transition-colors duration-200 font-medium py-1 ${
                  isHomeHero
                    ? 'text-white/85 hover:text-white'
                    : 'text-ink/75 hover:text-ink'
                } ${isActive ? (isHomeHero ? 'text-white border-b-2 border-amber-300' : 'text-ink border-b-2 border-ink') : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${BIZ.tel}`}
            className={`text-xs tracking-wider font-medium flex items-center gap-1.5 transition-colors ${
              isHomeHero ? 'text-white/85 hover:text-white' : 'text-ink/80 hover:text-ink'
            }`}
          >
            <Phone size={13} className="text-amber-400" />
            <span>{BIZ.phone}</span>
          </a>
          <Link
            to="/contact"
            className={`btn text-xs tracking-wider uppercase font-semibold px-5 py-2.5 transition-all duration-300 shadow-sm ${
              isHomeHero
                ? 'bg-amber-400 text-ink hover:bg-amber-300'
                : 'bg-ink text-white hover:bg-black'
            }`}
          >
            Request a Quote
          </Link>
        </div>

        {/* Mobile Header Right */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${BIZ.tel}`}
            className={`p-2 rounded-full border ${
              isHomeHero
                ? 'border-white/30 text-white bg-white/10'
                : 'border-ink/20 text-ink bg-mist'
            }`}
            aria-label="Call Hakimi Glass"
          >
            <Phone size={18} />
          </a>
          <button
            className={`p-2 rounded-lg border transition-colors ${
              isHomeHero
                ? 'border-white/30 text-white bg-white/10'
                : 'border-ink/20 text-ink bg-mist'
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-ink/15 shadow-2xl"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-ink/10">
                <img src={logoImg} alt="Hakimi Glass" className="h-10 w-auto object-contain" />
                <div>
                  <p className="font-display text-lg font-semibold text-ink leading-tight">HAKIMI GLASS</p>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-amber-700">Luxury Glass Installation</p>
                </div>
              </div>

              <nav className="grid gap-2" aria-label="Mobile Navigation">
                {NAV.map(([to, label]) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `py-2.5 px-3 rounded text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-ink text-white font-semibold'
                          : 'text-ink/85 hover:bg-mist'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                ))}
              </nav>

              <div className="pt-3 border-t border-ink/10 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${BIZ.tel}`}
                  className="btn border border-ink/20 text-ink text-xs py-3 rounded text-center justify-center font-medium"
                >
                  <Phone size={14} /> Call Now
                </a>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="btn bg-ink text-white text-xs py-3 rounded text-center justify-center font-medium"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white/80 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
        {/* Brand & Crest */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={logoImg}
              alt="Hakimi Glass Shield Logo"
              className="h-14 sm:h-16 w-auto object-contain drop-shadow-lg shrink-0"
            />
            <div>
              <p className="font-display text-2xl text-white tracking-[.15em] font-semibold leading-none">
                HAKIMI GLASS
              </p>
              <p className="text-[9px] tracking-[.25em] uppercase text-amber-300 font-medium mt-1">
                Luxury Glass Installation
              </p>
              <p className="text-[9px] tracking-[.15em] uppercase text-white/50 mt-0.5">
                Khajrana Main Road · Indore
              </p>
            </div>
          </div>
          <p className="text-white/70 leading-relaxed text-xs sm:text-sm">
            Indore’s specialized workshop for custom aluminium doors & windows, Domal sections, toughened architectural glass, designer mirrors, and stainless steel hardware.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-white font-medium mb-3 text-xs tracking-wider uppercase">Products & Services</p>
          <ul className="space-y-2 text-xs sm:text-sm text-white/70">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to={`/products-services#${s.id}`} className="hover:text-white transition-colors">
                  {s.t}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Shop Location */}
        <div>
          <p className="text-white font-medium mb-3 text-xs tracking-wider uppercase">Visit Workshop</p>
          <p className="flex items-start gap-2 text-xs sm:text-sm text-white/70 leading-relaxed mb-3">
            <MapPin size={15} className="shrink-0 mt-1 text-amber-300" />
            <span>{BIZ.address}</span>
          </p>
          <p className="flex items-center gap-2 text-xs text-white/60">
            <Clock size={14} className="shrink-0 text-white/70" />
            <span>Mon – Sat: 10:00 AM – 8:30 PM</span>
          </p>
          <a
            className="mt-3 inline-flex items-center gap-1.5 text-xs text-amber-300 underline hover:no-underline font-medium"
            href={BIZ.map}
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Contact Info */}
        <div>
          <p className="text-white font-medium mb-3 text-xs tracking-wider uppercase">Direct Contact</p>
          <div className="space-y-3 text-xs sm:text-sm">
            <a
              className="flex items-center gap-2.5 text-white hover:text-white/80 transition-colors"
              href={`tel:${BIZ.tel}`}
            >
              <Phone size={15} className="text-amber-300" />
              <span className="font-medium text-sm sm:text-base">{BIZ.phone}</span>
            </a>
            <a
              className="flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              href={waLink('Hello Hakimi Glass, I would like to enquire about glass/aluminium work in Indore.')}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              <span>WhatsApp Direct Enquiry</span>
            </a>
            <p className="text-white/50 text-xs pt-1">
              On-site measurements and estimates available across all areas of Indore.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-5 text-xs text-white/50 px-4">
        © {new Date().getFullYear()} Hakimi Glass & Aluminium, Indore. All rights reserved.
      </div>
    </footer>
  );
}

export default function App() {
  const loc = useLocation();

  return (
    <div className="min-h-screen flex flex-col justify-between overflow-x-hidden w-full max-w-full">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:text-ink focus:p-3 focus:border"
      >
        Skip to content
      </a>
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          id="main"
          key={loc.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex-grow w-full max-w-full overflow-x-hidden"
        >
          <Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products-services" element={<Services />} />
            <Route path="/our-work" element={<Work />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <a
        href={waLink('Hello Hakimi Glass, I would like a quotation for glass/aluminium work in Indore.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp with Hakimi Glass"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-[0_6px_25px_rgba(37,211,102,0.5)] flex items-center gap-2 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        <MessageCircle size={20} className="shrink-0 fill-white" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide pr-0.5">WhatsApp Us</span>
      </a>
    </div>
  );
}
