import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Star,
  Shield,
  Ruler,
  Layers,
  Wrench
} from 'lucide-react';
import { BIZ, SERVICES, WHY, STEPS, TESTIMONIALS } from './data.js';
import { GALLERY, HERO, ABOUT_IMG, LOGO_IMG, waLink, sendEnquiry } from './lib.js';

const useSEO = (title, description) =>
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name=description]')?.setAttribute('content', description);
  }, [title, description]);

const R = ({ children, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-30px' }}
    transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

const Eyebrow = ({ children }) => (
  <p className="text-[10px] sm:text-[11px] tracking-[.3em] uppercase text-amber-800 font-semibold mb-3">
    {children}
  </p>
);

const Band = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const x = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <div ref={ref} className="relative h-20 sm:h-28 overflow-hidden bg-mist border-y border-ink/5" aria-hidden>
      <motion.div
        style={{ x }}
        className="absolute inset-y-0 -inset-x-1/4 frost w-1/2 left-1/4 shadow-[0_0_80px_rgba(207,230,243,0.9)] opacity-60"
      />
      <div className="absolute inset-0 sheen opacity-30" />
    </div>
  );
};

const PageHead = ({ e, t, p }) => (
  <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 bg-gradient-to-b from-mist to-white border-b border-ink/10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <Eyebrow>{e}</Eyebrow>
      <h1 className="h-display text-3xl sm:text-5xl md:text-6xl max-w-4xl text-ink leading-[1.08] sm:leading-[1.05]">
        {t}
      </h1>
      {p && <p className="mt-4 sm:mt-5 max-w-2xl text-ink/75 text-sm sm:text-base md:text-lg leading-relaxed">{p}</p>}
    </div>
  </section>
);

const Cta = () => (
  <section className="bg-ink text-white py-14 sm:py-20 relative overflow-hidden">
    <div className="absolute inset-0 sheen opacity-10 pointer-events-none" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-12 gap-8 items-center">
      <div className="md:col-span-7">
        <p className="text-[10px] sm:text-[11px] tracking-[.3em] uppercase text-amber-300 mb-2 font-semibold">
          Get Started
        </p>
        <h2 className="h-display text-2xl sm:text-4xl md:text-5xl leading-tight">
          Planning a space? Let us quote it.
        </h2>
        <p className="mt-3 text-white/75 text-xs sm:text-sm md:text-base max-w-xl leading-relaxed">
          Share your opening measurements, room layout, or schedule a free on-site measurement visit in Indore.
        </p>
      </div>
      <div className="md:col-span-5 flex flex-col sm:flex-row gap-3 sm:gap-4 md:justify-end w-full sm:w-auto">
        <Link
          to="/contact"
          className="btn bg-amber-400 hover:bg-amber-300 text-ink font-semibold shadow-lg justify-center py-3.5"
        >
          Request a Quote <ArrowUpRight size={16} />
        </Link>
        <a
          href={waLink('Hello Hakimi Glass, I would like a quotation for glass/aluminium work in Indore.')}
          className="btn border border-white/40 hover:border-white text-white backdrop-blur-sm justify-center py-3.5 flex items-center gap-2"
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={16} className="text-emerald-400" /> WhatsApp Direct
        </a>
      </div>
    </div>
  </section>
);

function Visual() {
  const heroImage = HERO[0];
  if (!heroImage) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#14161a] via-[#22272e] to-[#2d343f]" aria-hidden />
    );
  }
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <img
        src={heroImage}
        alt="Hakimi Glass architectural glass and aluminium installation"
        className="w-full h-full object-cover scale-[1.02] transform transition-transform duration-1000"
      />
      {/* Natural, clean gradient: keeps the photo bright and lively while softly protecting text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
    </div>
  );
}

function Grid({ items, onOpen }) {
  if (!items.length) {
    return (
      <p className="border border-ink/15 p-8 text-ink/60 max-w-xl text-sm">
        Project photographs are being prepared. To see recent work, visit the shop or message us on WhatsApp.
      </p>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {items.map((g, i) => (
        <button
          key={g.src}
          onClick={() => onOpen?.(i)}
          className="group relative block w-full overflow-hidden bg-mist aspect-[4/3] text-left border border-ink/10 shadow-sm hover:shadow-xl transition-all duration-300 rounded-sm"
          aria-label={`View ${g.title}`}
        >
          <img
            src={g.src}
            alt={g.title}
            loading="lazy"
            className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
          <div className="absolute inset-0 sheen opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between text-white">
            <div className="pr-2">
              <span className="text-[9px] sm:text-[10px] tracking-[.25em] uppercase text-amber-300 block mb-0.5 font-medium">
                {g.cat}
              </span>
              <p className="font-display text-lg sm:text-xl leading-snug font-medium text-white group-hover:underline">
                {g.title}
              </p>
            </div>
            <span className="p-1.5 sm:p-2 bg-white/20 backdrop-blur-sm rounded-full text-white opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

export function Home() {
  useSEO(
    'Hakimi Glass & Aluminium | Glass, Aluminium Doors & Windows in Indore',
    'Custom aluminium doors and windows, Domal sections, toughened architectural glass, mirrors, and glass hardware on Khajrana Main Road, Indore.'
  );

  const [activePhoto, setActivePhoto] = useState(null);

  const getServiceThumb = (catName) => {
    return (
      GALLERY.find((g) => g.cat.toLowerCase() === catName.toLowerCase())?.src ||
      GALLERY[0]?.src
    );
  };

  const serviceHighlights = {
    aluminium: {
      badge: 'Heavy-Gauge Alloy',
      colSpan: 'lg:col-span-7',
      img: GALLERY.find((g) => g.title.toLowerCase().includes('sliding window') || g.cat.toLowerCase() === 'aluminium')?.src,
      tagline: 'High-strength sliding and casement window systems custom-fabricated with weather-sealed rubber gaskets and powder-coated finishes.'
    },
    domal: {
      badge: 'Silent European Slider',
      colSpan: 'lg:col-span-5',
      img: GALLERY.find((g) => g.cat.toLowerCase() === 'domal')?.src,
      tagline: 'Ultra-slim Domal profiles engineered for expansive panoramic glass spans, whisper-quiet gliding, and superior acoustic seal.'
    },
    toughened: {
      badge: 'Certified 8-12mm Safety',
      colSpan: 'lg:col-span-4',
      img: GALLERY.find((g) => g.title.toLowerCase().includes('toughened') || g.cat.toLowerCase() === 'glass')?.src,
      tagline: 'High-impact safety glass cut to exact opening measurements for frameless office partitions, shower cubicles, and railings.'
    },
    mirrors: {
      badge: 'Saint-Gobain & LED Backlit',
      colSpan: 'lg:col-span-4',
      img: GALLERY.find((g) => g.cat.toLowerCase() === 'mirrors')?.src,
      tagline: 'Saint-Gobain grade silver mirrors, custom LED backlit vanity mirrors, and beveled decorative glass tailored for luxury interiors.'
    },
    hardware: {
      badge: 'SS-304 Grade Hardware',
      colSpan: 'lg:col-span-4',
      img: GALLERY.find((g) => g.cat.toLowerCase() === 'hardware')?.src,
      tagline: 'Grade-304 stainless steel patch fittings, hydraulic floor springs, heavy-duty rollers, and designer architectural handles.'
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-end overflow-hidden pt-28 sm:pt-36 pb-14 sm:pb-24">
        <Visual />

        <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 text-white">
          <div className="max-w-4xl">
            {/* Location Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/30 bg-black/60 backdrop-blur-md text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-white mb-4 sm:mb-6 font-semibold shadow-md text-shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Khajrana Main Road · Indore
            </motion.div>

            {/* Headline with high-contrast text shadow and gold accent */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
              className="h-display text-4xl sm:text-6xl md:text-7xl lg:text-[6.2rem] xl:text-[7.2rem] tracking-tight leading-[1.08] sm:leading-[1.02] text-white text-shadow-hero font-bold"
            >
              Where Vision <br className="hidden sm:inline" />
              <span className="text-amber-300">Meets Glass.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-4 sm:mt-6 max-w-2xl text-white/95 text-sm sm:text-base md:text-lg font-normal leading-relaxed text-shadow-sm"
            >
              Custom aluminium doors & windows, Domal sliding systems, certified toughened glass partitions, and designer mirrors — fabricated to exact measurements for homes and spaces in Indore.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <Link
                to="/our-work"
                className="btn bg-amber-400 hover:bg-amber-300 text-ink font-semibold shadow-xl justify-center py-3.5"
              >
                Explore Our Work <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="btn border border-white/70 bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm font-semibold justify-center py-3.5 shadow-md text-shadow-sm"
              >
                Request a Quote
              </Link>
              <a
                href={`tel:${BIZ.tel}`}
                className="inline-flex items-center justify-center gap-2 text-white hover:text-amber-300 text-xs sm:text-sm font-semibold py-2 sm:ml-1 text-shadow-sm transition-colors"
              >
                <Phone size={14} className="text-amber-300" /> {BIZ.phone}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Showcase with Craftsmanship Visual */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <R className="md:col-span-6 space-y-5 sm:space-y-6">
            <Eyebrow>Hakimi Glass & Aluminium · Indore</Eyebrow>
            <h2 className="h-display text-3xl sm:text-5xl md:text-6xl text-ink leading-[1.08] sm:leading-[1.05]">
              Glass and aluminium, made to measure.
            </h2>
            <p className="text-base sm:text-lg text-ink/75 leading-relaxed">
              From heavy-duty aluminium sliding windows to frameless toughened glass partitions, Domal sections, and designer mirrors — Hakimi Glass supplies and fabricates directly for homes, showrooms, and offices from Khajrana Main Road, Indore.
            </p>
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-5 sm:pt-6 border-t border-ink/10">
              <div>
                <p className="font-display text-2xl sm:text-4xl text-ink font-semibold">15+</p>
                <p className="text-[10px] sm:text-xs text-ink/60 mt-1 uppercase tracking-wider">Years Experience</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-4xl text-ink font-semibold">1,000+</p>
                <p className="text-[10px] sm:text-xs text-ink/60 mt-1 uppercase tracking-wider">Jobs Delivered</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-4xl text-ink font-semibold">100%</p>
                <p className="text-[10px] sm:text-xs text-ink/60 mt-1 uppercase tracking-wider">Custom Fit</p>
              </div>
            </div>
            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-medium text-ink border-b-2 border-ink pb-0.5 hover:opacity-75 transition-opacity text-sm sm:text-base"
              >
                About our workshop <ArrowUpRight size={16} />
              </Link>
            </div>
          </R>

          {/* Visual Showcase Card */}
          <R className="md:col-span-6">
            <div className="relative overflow-hidden rounded-lg shadow-xl border border-ink/10 group">
              <img
                src={ABOUT_IMG || GALLERY[0]?.src}
                alt="Precision glass & aluminium craftsmanship at Hakimi Glass"
                className="w-full h-72 sm:h-96 md:h-[420px] object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[10px] tracking-[.3em] uppercase text-amber-300 block mb-1 font-medium">
                  Craftsmanship & Precision
                </span>
                <p className="font-display text-xl sm:text-2xl font-medium">
                  Millimetre-Accurate Fabrication
                </p>
                <p className="text-xs text-white/80 mt-1">
                  Measured on site and custom-cut in our Khajrana Main Road workshop.
                </p>
              </div>
            </div>
          </R>
        </div>
      </section>

      <Band />

      {/* Products & Services Section - Luxury Architectural Bento Showcase */}
      <section className="py-16 sm:py-24 bg-white relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <R className="mb-10 sm:mb-14">
            <Eyebrow>OUR FABRICATION SPECTRUM</Eyebrow>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="h-display text-3xl sm:text-5xl md:text-6xl text-ink leading-tight">
                  What we make & supply
                </h2>
                <p className="mt-3 text-ink/70 text-sm sm:text-base max-w-xl">
                  Custom-engineered glass and aluminium installations fabricated to millimetre tolerances in our Khajrana workshop.
                </p>
              </div>
              <Link
                to="/products-services"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-ink border-b-2 border-ink pb-1 hover:text-amber-800 transition-colors shrink-0"
              >
                View Full Specifications <ArrowUpRight size={15} />
              </Link>
            </div>
          </R>

          {/* Luxury Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
            {SERVICES.map((s, i) => {
              const cfg = serviceHighlights[s.id] || {
                badge: 'Custom Fabricated',
                colSpan: 'lg:col-span-4',
                img: getServiceThumb(s.cat),
                tagline: s.d
              };
              const cardImg = cfg.img || getServiceThumb(s.cat);

              return (
                <R
                  key={s.id}
                  className={`relative overflow-hidden rounded-2xl border border-ink/10 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between p-6 sm:p-8 min-h-[360px] sm:min-h-[420px] group ${cfg.colSpan}`}
                >
                  <Link
                    to={`/products-services#${s.id}`}
                    className="absolute inset-0 z-20"
                    aria-label={`View ${s.t}`}
                  />

                  {/* Background Image with smooth zoom on hover */}
                  <img
                    src={cardImg}
                    alt={s.t}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Multi-stage dark gradient overlays for rich contrast & readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30 group-hover:from-black/95 group-hover:via-black/50 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/30 pointer-events-none" />
                  <div className="absolute inset-0 sheen opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Top Bar: Number + Category + Feature Badge */}
                  <div className="relative z-10 flex items-start justify-between gap-3 pointer-events-none">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-amber-300 font-semibold tracking-wider">
                        0{i + 1}
                      </span>
                      <span className="text-white/40 text-xs">/</span>
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/80 font-medium">
                        {s.cat}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase bg-amber-400 text-ink shadow-md group-hover:bg-amber-300 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-ink" />
                      {cfg.badge}
                    </span>
                  </div>

                  {/* Bottom Bar: Title, Description, Tags & Interactive Arrow */}
                  <div className="relative z-10 pt-16 sm:pt-20 space-y-3 pointer-events-none">
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-white font-bold leading-tight group-hover:text-amber-300 transition-colors">
                        {s.t}
                      </h3>
                      <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center text-white shrink-0 group-hover:bg-amber-400 group-hover:text-ink group-hover:border-amber-400 group-hover:scale-110 transition-all duration-300 shadow-lg">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <p className="text-white/85 text-xs sm:text-sm leading-relaxed max-w-xl">
                      {cfg.tagline || s.d}
                    </p>

                    {/* Application Tag Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {s.a.map((app) => (
                        <span
                          key={app}
                          className="text-[10px] sm:text-[11px] bg-white/15 backdrop-blur-sm border border-white/20 text-white/90 px-2.5 py-0.5 rounded-md font-medium"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </R>
              );
            })}
          </div>

          {/* Bottom Trust Strip */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-mist border border-ink/10 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-ink/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-ink/10 flex items-center justify-center text-ink shrink-0 shadow-sm">
                <Ruler size={16} className="text-amber-700" />
              </div>
              <div>
                <p className="font-semibold text-ink text-xs sm:text-sm">Laser Precision</p>
                <p className="text-[11px] text-ink/60">Openings measured on site</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-ink/10 flex items-center justify-center text-ink shrink-0 shadow-sm">
                <Shield size={16} className="text-amber-700" />
              </div>
              <div>
                <p className="font-semibold text-ink text-xs sm:text-sm">Certified Toughened</p>
                <p className="text-[11px] text-ink/60">High-impact safety glass</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-ink/10 flex items-center justify-center text-ink shrink-0 shadow-sm">
                <Wrench size={16} className="text-amber-700" />
              </div>
              <div>
                <p className="font-semibold text-ink text-xs sm:text-sm">In-House Workshop</p>
                <p className="text-[11px] text-ink/60">Khajrana Road, Indore</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-ink/10 flex items-center justify-center text-ink shrink-0 shadow-sm">
                <MessageCircle size={16} className="text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-ink text-xs sm:text-sm">Quick Estimates</p>
                <p className="text-[11px] text-ink/60">Send sizes on WhatsApp</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Hakimi Glass */}
      <section className="py-16 sm:py-24 bg-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <R className="mb-10 sm:mb-12">
            <Eyebrow>Why Hakimi Glass</Eyebrow>
            <h2 className="h-display text-3xl sm:text-5xl md:text-6xl text-ink">
              The Hakimi Difference
            </h2>
          </R>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {WHY.map(([t, d], i) => (
              <R key={t} className="bg-white p-6 sm:p-8 border border-ink/10 shadow-sm rounded-lg flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-ink/40 block mb-2 sm:mb-3">0{i + 1}</span>
                  <h3 className="font-display text-xl sm:text-2xl text-ink mb-2 sm:mb-3">{t}</h3>
                  <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">{d}</p>
                </div>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Gallery */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <Eyebrow>Portfolio</Eyebrow>
              <h2 className="h-display text-3xl sm:text-5xl md:text-6xl text-ink">
                Selected Work
              </h2>
            </div>
            <Link
              to="/our-work"
              className="inline-flex items-center gap-1.5 font-medium border-b border-ink text-ink text-xs sm:text-sm pb-0.5"
            >
              Browse All Work <ArrowUpRight size={14} />
            </Link>
          </div>

          <Grid items={GALLERY.slice(0, 6)} onOpen={setActivePhoto} />
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto !== null && GALLERY[activePhoto] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-3 sm:p-6 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white p-2.5 bg-black/60 hover:bg-white/20 rounded-full z-50 transition-colors"
            aria-label="Close"
            onClick={() => setActivePhoto(null)}
          >
            <X size={22} />
          </button>
          <button
            className="absolute left-2 sm:left-4 text-white p-2 sm:p-3 bg-black/50 hover:bg-white/20 rounded-full transition-colors z-40"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhoto((activePhoto - 1 + GALLERY.length) % GALLERY.length);
            }}
          >
            <ChevronLeft size={28} />
          </button>
          <div className="max-h-[85vh] max-w-4xl text-center px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY[activePhoto].src}
              alt={GALLERY[activePhoto].title}
              className="max-h-[65vh] sm:max-h-[75vh] max-w-full object-contain mx-auto rounded shadow-2xl"
            />
            <p className="text-white mt-3 sm:mt-4 font-display text-lg sm:text-2xl font-medium">
              {GALLERY[activePhoto].title}
            </p>
            <p className="text-amber-300 text-[10px] sm:text-xs uppercase tracking-widest mt-0.5">
              {GALLERY[activePhoto].cat}
            </p>
          </div>
          <button
            className="absolute right-2 sm:right-4 text-white p-2 sm:p-3 bg-black/50 hover:bg-white/20 rounded-full transition-colors z-40"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhoto((activePhoto + 1) % GALLERY.length);
            }}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}

      {/* Our Process */}
      <section className="py-16 sm:py-24 bg-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>How We Work</Eyebrow>
          <h2 className="h-display text-3xl sm:text-5xl md:text-6xl text-ink mb-10 sm:mb-14">
            Our 4-Step Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {STEPS.map(([t, d], i) => (
              <R key={t} className="bg-white p-6 sm:p-8 rounded-lg border border-ink/10 shadow-sm">
                <p className="font-display text-4xl sm:text-5xl text-ink/20 font-medium">0{i + 1}</p>
                <h3 className="font-display text-xl sm:text-2xl text-ink mt-2 sm:mt-3">{t}</h3>
                <p className="text-xs sm:text-sm text-ink/70 mt-2 leading-relaxed">{d}</p>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Testimonials */}
      {TESTIMONIALS.length > 0 && (
        <section className="py-16 sm:py-24 bg-white border-t border-ink/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <R className="mb-10 sm:mb-14">
              <Eyebrow>Client Reviews</Eyebrow>
              <h2 className="h-display text-3xl sm:text-5xl md:text-6xl text-ink">
                Trusted across Indore
              </h2>
            </R>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <R key={t.name} className="p-6 sm:p-8 bg-mist/50 border border-ink/10 rounded-lg flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 text-amber-500 mb-3 sm:mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-ink/80 text-sm sm:text-base italic leading-relaxed">
                      “{t.text}”
                    </p>
                  </div>
                  <footer className="mt-5 sm:mt-6 pt-4 border-t border-ink/10">
                    <p className="font-display text-base sm:text-lg text-ink font-semibold">{t.name}</p>
                    <p className="text-[11px] sm:text-xs text-ink/50 mt-0.5">{t.role}</p>
                  </footer>
                </R>
              ))}
            </div>
          </div>
        </section>
      )}

      <Cta />
    </>
  );
}

export function About() {
  useSEO(
    'About | Hakimi Glass & Aluminium, Indore',
    'About Hakimi Glass & Aluminium: Indore’s specialized glass and aluminium workshop on Khajrana Main Road.'
  );

  return (
    <>
      <PageHead
        e="About Our Workshop"
        t="Indore’s glass and aluminium workshop with an architect's eye for detail."
        p="Based on Khajrana Main Road, Hakimi Glass & Aluminium has fabricated custom aluminium frames, Domal sections, toughened glass, and mirrors for hundreds of homes, shops, and offices across Indore."
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <R className="md:col-span-6 space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-ink/75 leading-relaxed">
            <Eyebrow>Our Story & Craft</Eyebrow>
            <h2 className="h-display text-2xl sm:text-4xl md:text-5xl text-ink leading-tight">
              Quality glasswork is decided by millimetres.
            </h2>
            <p>
              When it comes to sliding aluminium windows, heavy Domal patio doors, or frameless toughened glass partitions, there is no margin for error. A minor miscalculation results in air leaks, water seepage, or rattling sliders.
            </p>
            <p>
              At Hakimi Glass, we visit every site personally, measure openings with precision laser and physical gauges, and fabricate frames to match each opening’s exact tolerances.
            </p>
            <p>
              We serve homeowners, architects, and contractors who want reliable workmanship, fair pricing, and a physical workshop in Indore they can visit at any time.
            </p>
          </R>

          <R className="md:col-span-6">
            <div className="relative rounded-lg overflow-hidden shadow-xl border border-ink/10">
              <img
                src={ABOUT_IMG || GALLERY[1]?.src}
                alt="Hakimi Glass workshop craftsmanship"
                className="w-full h-72 sm:h-96 md:h-[400px] object-cover"
              />
              <div className="p-5 sm:p-6 bg-ink text-white">
                <div className="flex items-center gap-3 mb-2">
                  <img src={LOGO_IMG} alt="Hakimi Glass Shield" className="h-8 w-auto object-contain" />
                  <p className="font-display text-lg sm:text-xl font-medium">Shop No. 10, Khajrana Main Road</p>
                </div>
                <p className="text-xs text-white/70">
                  Opposite Little Flower School, Utkarsh Vihar Colony, Indore · Open Mon – Sat
                </p>
              </div>
            </div>
          </R>
        </div>
      </section>

      {/* Materials & Standards */}
      <section className="py-14 sm:py-20 bg-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <R className="mb-10 sm:mb-12">
            <Eyebrow>Quality Standards</Eyebrow>
            <h2 className="h-display text-2xl sm:text-4xl md:text-5xl text-ink">
              Materials we build with
            </h2>
          </R>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white p-5 sm:p-6 rounded-lg border border-ink/10 shadow-sm">
              <Ruler className="text-ink mb-3 sm:mb-4" size={26} />
              <h3 className="font-display text-xl sm:text-2xl text-ink mb-1.5">Heavy Aluminium</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Anodized and powder-coated heavy-gauge aluminium profiles built to withstand daily wear and monsoon weathering.
              </p>
            </div>
            <div className="bg-white p-5 sm:p-6 rounded-lg border border-ink/10 shadow-sm">
              <Shield className="text-ink mb-3 sm:mb-4" size={26} />
              <h3 className="font-display text-xl sm:text-2xl text-ink mb-1.5">Certified Toughened</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                High-impact safety glass with polished edges and certified thermal treatment for partitions, doors, and railings.
              </p>
            </div>
            <div className="bg-white p-5 sm:p-6 rounded-lg border border-ink/10 shadow-sm">
              <Layers className="text-ink mb-3 sm:mb-4" size={26} />
              <h3 className="font-display text-xl sm:text-2xl text-ink mb-1.5">Domal Systems</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Slim European-style Domal sliding systems for ultra-smooth movement, acoustic insulation, and wide panoramic glass.
              </p>
            </div>
            <div className="bg-white p-5 sm:p-6 rounded-lg border border-ink/10 shadow-sm">
              <Wrench className="text-ink mb-3 sm:mb-4" size={26} />
              <h3 className="font-display text-xl sm:text-2xl text-ink mb-1.5">SS-304 Hardware</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Grade 304 stainless steel patch fittings, hydraulic floor springs, durable rollers, and anti-corrosive fasteners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}

export function Services() {
  useSEO(
    'Products & Services | Hakimi Glass & Aluminium',
    'Aluminium doors and windows, Domal sections, toughened architectural glass, mirrors, and glass hardware in Indore.'
  );

  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    }
  }, []);

  return (
    <>
      <PageHead
        e="Products & Services"
        t="Everything in glass and aluminium."
        p="Explore our primary fabrication and supply services below. Each is custom-made to your opening measurements and specifications."
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 divide-y divide-ink/15">
          {SERVICES.map((s, i) => {
            const matchingImages = GALLERY.filter(
              (g) => g.cat.toLowerCase() === s.cat.toLowerCase()
            ).slice(0, 2);

            return (
              <R key={s.id}>
                <div id={s.id} className="grid md:grid-cols-12 gap-6 sm:gap-8 py-12 sm:py-16 scroll-mt-28">
                  {/* Left: Heading */}
                  <div className="md:col-span-4">
                    <p className="text-ink/40 text-xs sm:text-sm font-mono mb-1.5">0{i + 1}</p>
                    <h2 className="h-display text-2xl sm:text-4xl md:text-5xl text-ink">
                      {s.t}
                    </h2>
                    <span className="inline-block mt-2.5 px-2.5 py-1 bg-ink/5 text-ink/80 text-[11px] font-mono rounded">
                      Category: {s.cat}
                    </span>
                  </div>

                  {/* Middle: Description & Applications */}
                  <div className="md:col-span-4 space-y-4 sm:space-y-5">
                    <p className="text-xs sm:text-sm md:text-base text-ink/75 leading-relaxed">{s.d}</p>
                    <div>
                      <p className="text-[10px] sm:text-xs uppercase tracking-wider text-ink/50 font-semibold mb-2">
                        Common Applications:
                      </p>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {s.a.map((app) => (
                          <span
                            key={app}
                            className="text-[10px] sm:text-xs bg-mist px-2.5 py-1 rounded text-ink/80 border border-ink/10"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Link
                        to={`/contact?req=${encodeURIComponent(s.t)}`}
                        className="btn-dark text-xs tracking-wider uppercase font-semibold inline-flex items-center gap-2 py-3"
                      >
                        Enquire for this work <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Real Project Photos */}
                  <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchingImages.map((g) => (
                      <button
                        key={g.src}
                        onClick={() => setActivePhoto(g)}
                        className="group relative block w-full aspect-[4/3] overflow-hidden rounded border border-ink/10 bg-mist text-left"
                      >
                        <img
                          src={g.src}
                          alt={g.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5 text-white">
                          <span className="text-[11px] leading-tight font-medium">
                            {g.title}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </R>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setActivePhoto(null)}
        >
          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white p-2.5 bg-black/60 rounded-full hover:bg-white/20"
            aria-label="Close"
            onClick={() => setActivePhoto(null)}
          >
            <X size={22} />
          </button>
          <div className="max-h-[85vh] max-w-4xl text-center px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[65vh] sm:max-h-[75vh] max-w-full object-contain mx-auto rounded shadow-2xl"
            />
            <p className="text-white mt-3 font-display text-xl sm:text-2xl">{activePhoto.title}</p>
            <p className="text-amber-300 text-xs uppercase tracking-widest mt-1">
              {activePhoto.cat}
            </p>
          </div>
        </div>
      )}

      <Cta />
    </>
  );
}

export function Work() {
  useSEO(
    'Our Work | Hakimi Glass & Aluminium',
    'Photographs of glass and aluminium installations by Hakimi Glass & Aluminium, Indore.'
  );

  const cats = ['All', ...new Set(GALLERY.map((g) => g.cat))];
  const [selectedCat, setSelectedCat] = useState('All');
  const [activeIdx, setActiveIdx] = useState(null);

  const filteredItems = GALLERY.filter(
    (g) => selectedCat === 'All' || g.cat.toLowerCase() === selectedCat.toLowerCase()
  );

  useEffect(() => {
    if (activeIdx === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight')
        setActiveIdx((prev) => (prev + 1) % filteredItems.length);
      if (e.key === 'ArrowLeft')
        setActiveIdx((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIdx, filteredItems.length]);

  return (
    <>
      <PageHead
        e="Our Portfolio"
        t="Fabrication & Installation Gallery."
        p="Browse photographs of real glass and aluminium installations completed for residences, commercial spaces, and showrooms around Indore."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Filter Pills */}
          {cats.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8 sm:mb-12">
              {cats.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  aria-pressed={selectedCat === cat}
                  className={`px-4 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all duration-200 border ${
                    selectedCat === cat
                      ? 'bg-ink text-white border-ink shadow-sm'
                      : 'border-ink/20 text-ink/70 hover:border-ink hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <Grid items={filteredItems} onOpen={setActiveIdx} />
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeIdx !== null && filteredItems[activeIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setActiveIdx(null)}
        >
          <button
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white p-2.5 bg-black/60 hover:bg-white/20 rounded-full z-50"
            aria-label="Close"
            onClick={() => setActiveIdx(null)}
          >
            <X size={22} />
          </button>
          <button
            className="absolute left-2 sm:left-4 text-white p-2 sm:p-3 bg-black/50 hover:bg-white/20 rounded-full z-40"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx - 1 + filteredItems.length) % filteredItems.length);
            }}
          >
            <ChevronLeft size={30} />
          </button>
          <div className="max-h-[85vh] max-w-4xl text-center px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={filteredItems[activeIdx].src}
              alt={filteredItems[activeIdx].title}
              className="max-h-[65vh] sm:max-h-[75vh] max-w-full object-contain mx-auto rounded shadow-2xl"
            />
            <p className="text-white mt-3 font-display text-xl sm:text-2xl font-medium">
              {filteredItems[activeIdx].title}
            </p>
            <p className="text-amber-300 text-xs uppercase tracking-widest mt-1">
              Category: {filteredItems[activeIdx].cat}
            </p>
          </div>
          <button
            className="absolute right-2 sm:right-4 text-white p-2 sm:p-3 bg-black/50 hover:bg-white/20 rounded-full z-40"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx + 1) % filteredItems.length);
            }}
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}

      <Cta />
    </>
  );
}

export function Contact() {
  useSEO(
    'Contact & Get a Quote | Hakimi Glass & Aluminium',
    'Request a quote from Hakimi Glass & Aluminium, Khajrana Main Road, Indore. Call, WhatsApp, or send an enquiry.'
  );

  const req = new URLSearchParams(window.location.search).get('req') || '';
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: req,
    message: '',
    location: '',
    hp: ''
  });
  const [status, setStatus] = useState('idle');

  const setField = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const msg = `Hello Hakimi Glass, I would like a quotation.\nName: ${form.name}\nPhone: ${form.phone}\nRequirement: ${form.requirement}\nLocation: ${form.location}\nDetails: ${form.message}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.hp) return;
    setStatus('sending');
    const res = await sendEnquiry(form);
    if (res.ok) {
      setStatus('done');
    } else if (res.fallback) {
      window.open(waLink(msg), '_blank');
      setStatus('wa');
    } else {
      setStatus('err');
    }
  };

  const inp =
    'w-full border border-ink/20 bg-white px-3.5 py-3 text-base sm:text-sm focus:border-ink outline-none transition-colors rounded-none';

  return (
    <>
      <PageHead
        e="Get In Touch"
        t="Request a custom quotation."
        p="Tell us about your requirements or room measurements. We will get back to you with guidance and transparent pricing."
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-5 gap-10 sm:gap-14">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 grid gap-4 sm:gap-5 bg-mist/30 p-5 sm:p-8 rounded-lg border border-ink/10 shadow-sm"
            aria-label="Enquiry form"
          >
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <label className="text-xs font-semibold uppercase tracking-wider text-ink/75">
                Full Name *
                <input
                  required
                  className={`mt-1.5 ${inp}`}
                  placeholder="e.g. Mustafa Bhai"
                  value={form.name}
                  onChange={setField('name')}
                  autoComplete="name"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wider text-ink/75">
                Phone Number *
                <input
                  required
                  type="tel"
                  pattern="[0-9+ ]{10,15}"
                  className={`mt-1.5 ${inp}`}
                  placeholder="e.g. +91 94259 00000"
                  value={form.phone}
                  onChange={setField('phone')}
                  autoComplete="tel"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <label className="text-xs font-semibold uppercase tracking-wider text-ink/75">
                Email (optional)
                <input
                  type="email"
                  className={`mt-1.5 ${inp}`}
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={setField('email')}
                  autoComplete="email"
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-wider text-ink/75">
                Requirement *
                <select
                  required
                  className={`mt-1.5 ${inp}`}
                  value={form.requirement}
                  onChange={setField('requirement')}
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.t}>
                      {s.t}
                    </option>
                  ))}
                  <option value="Other / Custom Work">Other / Custom Glass or Aluminium Work</option>
                </select>
              </label>
            </div>

            <label className="text-xs font-semibold uppercase tracking-wider text-ink/75">
              Site Location in Indore
              <input
                className={`mt-1.5 ${inp}`}
                placeholder="e.g. Vijay Nagar, Palasia, Saket, Khajrana..."
                value={form.location}
                onChange={setField('location')}
              />
            </label>

            <label className="text-xs font-semibold uppercase tracking-wider text-ink/75">
              Project Description / Dimensions (approx.)
              <textarea
                rows="4"
                className={`mt-1.5 ${inp}`}
                placeholder="Provide opening sizes, number of windows/doors, glass thickness required, or any specific details..."
                value={form.message}
                onChange={setField('message')}
              />
            </label>

            <input
              tabIndex="-1"
              autoComplete="off"
              className="hidden"
              aria-hidden
              value={form.hp}
              onChange={setField('hp')}
            />

            <div>
              <button
                className="btn-dark w-full sm:w-auto px-8 py-3.5 text-xs font-semibold uppercase tracking-wider justify-center"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Submitting…' : 'Submit Enquiry'}
              </button>
            </div>

            <p role="status" className="text-sm font-medium">
              {status === 'done' && (
                <span className="text-emerald-700">
                  Thank you! We have received your enquiry and will contact you promptly.
                </span>
              )}
              {status === 'wa' && (
                <span className="text-emerald-700">
                  WhatsApp opened with your enquiry details. Please press Send in WhatsApp to complete.
                </span>
              )}
              {status === 'err' && (
                <span className="text-red-600">
                  Something went wrong. Please call us directly at {BIZ.phone} or WhatsApp us.
                </span>
              )}
            </p>
          </form>

          {/* Contact Details & Google Map */}
          <aside className="lg:col-span-2 space-y-6 sm:space-y-8">
            <div className="bg-mist/40 p-5 sm:p-6 rounded-lg border border-ink/10 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                Direct Contact
              </p>
              <a
                className="flex items-center gap-3 text-lg sm:text-xl font-display font-medium text-ink hover:underline"
                href={`tel:${BIZ.tel}`}
              >
                <Phone size={20} className="text-amber-700 shrink-0" />
                <span>{BIZ.phone}</span>
              </a>
              <a
                className="btn-dark w-full justify-center text-xs tracking-wider uppercase font-medium bg-[#25D366] hover:bg-[#20bd5a] text-white border-0 shadow-md py-3"
                target="_blank"
                rel="noreferrer"
                href={waLink('Hello Hakimi Glass, I would like a quotation for glass/aluminium work.')}
              >
                <MessageCircle size={16} /> WhatsApp Us Directly
              </a>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                Workshop Location
              </p>
              <p className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/80 leading-relaxed">
                <MapPin size={18} className="shrink-0 mt-0.5 text-amber-700" />
                <span>{BIZ.address}</span>
              </p>
            </div>

            <div className="rounded-lg overflow-hidden border border-ink/10 shadow-sm">
              <iframe
                title="Hakimi Glass & Aluminium on Google Maps"
                src={BIZ.embed}
                loading="lazy"
                className="w-full h-64 sm:h-72 border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>

      <Cta />
    </>
  );
}
