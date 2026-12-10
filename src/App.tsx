import { useEffect, useRef, useState } from 'react';
import { submitLead } from '@/lib/supabase';
import {
  Sparkles,
  Clock,
  CalendarDays,
  Star,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  ChevronsLeftRight,
  Check,
  X,
  Phone,
  Menu,
} from 'lucide-react';

const NAVY = '#102341';
const GREEN = '#A6CE39';

const VIDEO_URL = 'https://drive.google.com/file/d/15E4srOcZaqL807wI6YqeyCDvautwEdO0/preview';

const HEADER_LOGO =
  'https://www.seamlesshealth.ca/wp-content/uploads/2026/06/header-logo.png';
const FOOTER_LOGO =
  'https://www.seamlesshealth.ca/wp-content/uploads/elementor/thumbs/footer-logo-rvv0lkxspd5be5xuglzuh9949b1mswuaxvexl5fpv6.png';
const LEAFS_IMG = 'https://www.seamlesshealth.ca/wp-content/uploads/2026/06/leafs-768x316.png';
const HERO_POSTER =
  'https://www.seamlesshealth.ca/wp-content/uploads/2026/09/co2-youlaser-banner-poster2.jpg';
const BEFORE_IMG =
  'https://www.seamlesshealth.ca/wp-content/uploads/2026/10/co2-resurfacing-before-v3-603x1024.jpg';
const AFTER_IMG =
  'https://www.seamlesshealth.ca/wp-content/uploads/2026/10/co2-resurfacing-after-v3-603x1024.jpg';
const EBOOK_COVER = 'https://www.seamlesshealth.ca/wp-content/uploads/2026/09/mm-co2-youlaser-219x300.jpg';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-xs font-semibold uppercase tracking-[0.25em] mb-3"
      style={{ color: GREEN }}
    >
      {children}
    </p>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Benefits', href: '#benefits' },
    { label: 'Downtime', href: '#downtime' },
    { label: 'Steps', href: '#steps' },
    { label: 'Results', href: '#results' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(16,35,65,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.25)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#top" className="flex items-center" aria-label="Seamless Health home">
            <img src={HEADER_LOGO} alt="Seamless Health" className="h-9 md:h-11 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#ebook"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#102341] transition-transform hover:scale-105"
              style={{ backgroundColor: GREEN }}
            >
              Free E-Book
              <ArrowRight className="w-4 h-4" />
            </a>
          </nav>
          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div
          className="md:hidden px-4 pb-6 pt-2 space-y-2"
          style={{ backgroundColor: NAVY }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-white/90 hover:bg-white/10 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#ebook"
            onClick={() => setOpen(false)}
            className="block text-center px-5 py-3 rounded-full text-sm font-semibold text-[#102341]"
            style={{ backgroundColor: GREEN }}
          >
            Get the Free E-Book
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden" style={{ backgroundColor: NAVY }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 75% 30%, rgba(166,206,57,0.16), transparent 65%), radial-gradient(ellipse 50% 40% at 15% 85%, rgba(45,232,191,0.08), transparent 60%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ backgroundColor: 'rgba(166,206,57,0.15)', color: GREEN }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              CO2 Laser Skin Resurfacing · Stouffville ON
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1]">
              One treatment.{' '}
              <span className="relative inline-block" style={{ color: GREEN }}>
                Multiple skin concerns.
              </span>
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-xl">
              CO2 laser resurfacing is the gold standard for stimulating collagen — improving fine
              lines, acne scars, enlarged pores, sun damage, pigmentation and uneven texture.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#ebook"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-[#102341] transition-all hover:shadow-lg hover:shadow-lime-500/25 hover:-translate-y-0.5"
                style={{ backgroundColor: GREEN }}
              >
                Download the Free E-Book
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#steps"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
              >
                See How It Works
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-current" style={{ color: GREEN }} />
                <span>
                  <strong className="text-white">170+</strong> five-star reviews
                </span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-white/20" />
              <div className="hidden sm:flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" style={{ color: GREEN }} />
                <span>
                  <strong className="text-white">2-in-1</strong> YouLaser technology
                </span>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: '150ms' }}>
            <div
              className="absolute -inset-4 rounded-3xl blur-2xl opacity-30"
              style={{ background: `linear-gradient(135deg, ${GREEN}, ${'#2DE8BF'})` }}
            />
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              style={{ aspectRatio: '16 / 10.5', backgroundColor: '#0B1830' }}
            >
              <img
                src={HERO_POSTER}
                alt="CO2 skin resurfacing with the YouLaser at Seamless Health"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <iframe
                src={VIDEO_URL}
                title="CO2 Skin Resurfacing video"
                allow="autoplay; encrypted-media; fullscreen"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 border-t border-white/10 pt-10">
          {[
            { value: '2-in-1', label: 'Laser' },
            { value: '1-2', label: 'Weeks Recovery' },
            { value: '2-4', label: 'Sessions Typical' },
            { value: '170+', label: '5-Star Reviews' },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100}>
              <div>
                <div className="text-3xl md:text-4xl font-bold" style={{ color: GREEN }}>
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-white/60">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    title: 'Smoother Texture',
    body: 'Improves skin texture and minimizes both acne and surgical scars.',
  },
  {
    title: 'Softer Lines',
    body: 'Minimizes the appearance of fine lines and wrinkles.',
  },
  {
    title: 'Refined Pores',
    body: 'Reduces the appearance of enlarged pores.',
  },
  {
    title: 'Even Tone & Collagen',
    body: 'Decreases pigmentation and uneven tone while stimulating collagen production.',
  },
];

function Benefits() {
  return (
    <section id="benefits" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel>Why Consider CO2</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>
              What the YouLaser Can Do
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              One laser, five different problems — safe when performed by a highly trained Laser
              Technician or Nurse.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 100}>
              <div
                className="group h-full p-7 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: 'rgba(166,206,57,0.15)' }}
                >
                  <CheckCircle2 className="w-5 h-5" style={{ color: GREEN }} />
                </div>
                <h3 className="font-semibold text-lg" style={{ color: NAVY }}>
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const bounds = slider.getBoundingClientRect();
    const nextPosition = ((clientX - bounds.left) / bounds.width) * 100;
    setPosition(Math.min(100, Math.max(0, nextPosition)));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePosition(event.clientX);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((current) => Math.max(0, current - 5));
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((current) => Math.min(100, current + 5));
    }
  };

  return (
    <div>
      <div
        ref={sliderRef}
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after CO2 skin resurfacing results"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-xl outline-none ring-offset-4 focus-visible:ring-2 focus-visible:ring-[#A6CE39]"
        style={{ touchAction: 'none', backgroundColor: NAVY }}
        onPointerDown={handlePointerDown}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            updatePosition(event.clientX);
          }
        }}
        onKeyDown={handleKeyDown}
      >
        <img
          src={AFTER_IMG}
          alt="Patient after CO2 skin resurfacing with smoother skin and softer lines"
          className="absolute inset-0 h-full w-full object-cover object-top"
          loading="lazy"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={BEFORE_IMG}
            alt="Patient before CO2 skin resurfacing"
            className="absolute inset-0 h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between p-4 sm:p-5">
          <span className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider shadow-sm" style={{ color: NAVY }}>
            Before
          </span>
          <span className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider shadow-sm" style={{ color: NAVY }}>
            After
          </span>
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.3)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#102341]/80 text-white shadow-lg">
            <ChevronsLeftRight className="h-5 w-5" />
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs uppercase tracking-widest text-slate-400">
        Drag the divider to compare · Actual Seamless Health patient
      </p>
    </div>
  );
}

function About() {
  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: '#F7F9F4' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <div>
              <SectionLabel>What Is CO2 Skin Resurfacing?</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight" style={{ color: NAVY }}>
                Controlled injury. Real renewal.
              </h2>
              <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
                <p>
                  CO2 laser skin resurfacing is one of our most effective treatments for fine
                  lines, wrinkles, acne scars, enlarged pores, uneven texture, sun damage and
                  pigmentation. Controlled microthermal zones stimulate your skin's natural
                  healing response and production of new collagen and elastin.
                </p>
                <p>
                  One of the advantages of YouLaser is its flexibility. By combining fractional
                  CO2 and Er:YAG (erbium) laser technology, treatments can be customized to your
                  skin concerns, treatment goals and preferred amount of downtime.
                </p>
                <p>
                  Lighter treatments can offer faster recovery, while more intensive resurfacing
                  can be selected when deeper collagen remodeling is the goal — balancing results
                  with recovery time to fit your skin and lifestyle.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <BeforeAfterSlider />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const DOWNTIME = [
  {
    period: 'Days 1 to 2',
    body: 'Redness, swelling and a warm tingling. Normal, expected, and it settles.',
  },
  {
    period: 'Days 3 to 7',
    body: 'Your skin keeps healing. No makeup for a minimum of 3 to 4 days while it heals properly.',
  },
  {
    period: 'Weeks 1 to 2',
    body: 'Initial results appear once healing completes. Collagen keeps building, so full results take several weeks.',
  },
];

function Downtime() {
  return (
    <section id="downtime" className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: NAVY }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 85% 20%, rgba(166,206,57,0.1), transparent 60%)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel>No Surprises</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-bold text-white">The Downtime, Honestly</h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              CO2 resurfacing works by injuring the skin on purpose, so it asks something of you
              in return. Here's exactly what the first two weeks look like — plan around it and
              it's very manageable.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {DOWNTIME.map((d, i) => (
            <Reveal key={d.period} delay={i * 120}>
              <div
                className="h-full p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-300"
              >
                <div
                  className="text-5xl font-bold opacity-25"
                  style={{ color: GREEN }}
                >
                  0{i + 1}
                </div>
                <h3 className="mt-4 font-semibold text-lg text-white">{d.period}</h3>
                <p className="mt-2 text-sm text-white/65 leading-relaxed">{d.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: 'Consultation & Prep',
    body: "We review your skin, history and goals, and tailor the laser settings to your skin type. For a week before: no retinoids, exfoliants, aspirin or fish oil, and no tanning for two weeks. Arrive with clean skin.",
  },
  {
    title: 'Numbing Cream Applied',
    body: 'A topical numbing cream is applied and left to take effect before we begin.',
  },
  {
    title: 'Laser Treatment',
    body: 'A warm, prickling sensation with mild to moderate discomfort.',
  },
  {
    title: 'Healed Results',
    body: 'Your skin heals, with results in 1 to 2 weeks, then collagen keeps building.',
  },
];

function Steps() {
  return (
    <section id="steps" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <SectionLabel>Your Experience</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>
              What to Expect: Step by Step
            </h2>
            <p className="mt-4 text-slate-600">
              One appointment, from consultation to recovery. Here is how it goes.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="relative text-center px-2">
                <div
                  className="mx-auto w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-[#102341] shadow-md"
                  style={{ backgroundColor: GREEN }}
                >
                  {i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-7 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px"
                    style={{ backgroundColor: 'rgba(16,35,65,0.12)' }}
                  />
                )}
                <h3 className="mt-5 font-semibold text-lg" style={{ color: NAVY }}>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: '#F7F9F4' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <SectionLabel>Investment</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>
            Personalized Pricing
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Most people need 2 to 4 sessions spaced 4 to 6 weeks apart, then maintenance once or
            twice a year. How many depends on your skin and what you're treating.
          </p>
          <div
            className="mt-10 rounded-3xl p-10 text-white shadow-xl"
            style={{
              backgroundColor: NAVY,
              backgroundImage:
                'radial-gradient(ellipse 70% 60% at 80% 0%, rgba(166,206,57,0.14), transparent 60%)',
            }}
          >
            <p className="text-sm uppercase tracking-widest text-white/60">
              CO2 Skin Resurfacing
            </p>
            <p className="mt-3 text-5xl font-bold">
              Starting at <span style={{ color: GREEN }}>$1,200</span>
            </p>
            <p className="mt-2 text-white/60 text-sm">+ HST · package pricing available</p>
            <a
              href="#ebook"
              className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[#102341] transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: GREEN }}
            >
              Start With the Free E-Book
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'Is CO2 laser skin resurfacing safe?',
    a: 'Yes, CO2 Laser Skin Resurfacing is a safe treatment when performed by a highly trained Laser Technician or Nurse. Temporary redness and swelling are normal and typically subside within a few days to a week.',
  },
  {
    q: 'Is it suitable for all skin types?',
    a: 'Yes. The YouLaser combines two wavelengths, so we can adjust the treatment to your skin tone, using a gentler approach for darker skin to keep the risk of pigment changes low. We assess your skin at your consultation and set your treatment to match.',
  },
  {
    q: 'What are the side effects?',
    a: 'Temporary redness and swelling are normal and typically settle within a few days to a week. Your skin is fully healed in 1 to 2 weeks.',
  },
  {
    q: 'When can I wear makeup again?',
    a: 'Avoid makeup for a minimum of 3 to 4 days so the skin can heal properly. After that, use gentle, non-comedogenic products.',
  },
  {
    q: 'How many sessions will I need, and when will I see results?',
    a: 'Most people need 2 to 4 sessions. We recommend a plan based on your goals, your lifestyle and your tolerance for downtime: either a series of less aggressive treatments, or fewer, more significant treatments. You may notice initial results 1 to 2 weeks post-treatment once your skin has healed, with full results taking several weeks as collagen continues to build.',
  },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div
      className="rounded-2xl border transition-colors duration-300 overflow-hidden"
      style={{
        borderColor: open ? GREEN : 'rgba(16,35,65,0.08)',
        backgroundColor: open ? '#FAFCF3' : 'white',
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-semibold" style={{ color: NAVY }}>
          {q}
        </span>
        <ChevronDown
          className="w-5 h-5 shrink-0 transition-transform duration-300"
          style={{ color: GREEN, transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </button>
      <div
        className="grid transition-all duration-300 ease-in-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm text-slate-600 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <SectionLabel>Common Questions</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: NAVY }}>
              Frequently Asked Questions
            </h2>
          </div>
        </Reveal>
        <div className="mt-10 space-y-4">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <FaqItem
                q={f.q}
                a={f.a}
                open={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ebook() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) {
      setStatus('error');
      setErrorMsg('Please enter your name and email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    setErrorMsg('');
    try {
      await submitLead(firstName.trim(), email.trim(), phone.trim() || null);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg('Something went wrong saving your info. Please try again.');
    }
  };

  return (
    <section id="ebook" className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: NAVY }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 20%, rgba(166,206,57,0.14), transparent 60%), radial-gradient(ellipse 50% 40% at 90% 90%, rgba(45,232,191,0.08), transparent 60%)',
        }}
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="flex justify-center lg:justify-end">
              <div className="relative animate-float-slow">
                <div
                  className="absolute -inset-6 rounded-3xl blur-2xl opacity-40"
                  style={{ background: `linear-gradient(135deg, ${GREEN}, #2DE8BF)` }}
                />
                <div
                  className="relative w-56 sm:w-64 rounded-xl overflow-hidden shadow-2xl border-4 border-white/10"
                  style={{ aspectRatio: '3 / 4', backgroundColor: '#0B1830' }}
                >
                  <img
                    src={EBOOK_COVER}
                    alt="The Complete Guide to CO2 Skin Resurfacing e-book cover"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 px-4 py-4 text-center"
                    style={{ background: 'linear-gradient(to top, rgba(11,24,48,0.95), transparent)' }}
                  >
                    <p className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: GREEN }}>
                      Free E-Book
                    </p>
                    <p className="text-sm font-semibold text-white leading-snug mt-1">
                      The Complete Guide to CO2 Skin Resurfacing
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <SectionLabel>Free Lead Magnet E-Book</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Everything you need to know before your first CO2 treatment
              </h2>
              <p className="mt-4 text-white/70 leading-relaxed">
                Inside this free guide: how CO2 resurfacing works, whether it's right for your
                skin type, honest downtime timelines, pricing explained, and how to prepare for
                the best possible results. Get it delivered to your inbox instantly.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Is CO2 right for your skin type and concerns?',
                  'The honest recovery timeline, day by day',
                  'How much it costs and how to plan your sessions',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-white/80">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: GREEN }} />
                    {point}
                  </li>
                ))}
              </ul>

              {status === 'success' ? (
                <div
                  className="mt-8 rounded-2xl p-8 text-center border"
                  style={{ backgroundColor: 'rgba(166,206,57,0.12)', borderColor: 'rgba(166,206,57,0.4)' }}
                >
                  <CheckCircle2 className="w-12 h-12 mx-auto" style={{ color: GREEN }} />
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    You're all set{firstName ? `, ${firstName.trim()}` : ''}!
                  </h3>
                  <p className="mt-2 text-sm text-white/70">
                    Your free CO2 Skin Resurfacing guide is on its way to{' '}
                    <strong className="text-white">{email.trim()}</strong>. Check your inbox in the
                    next few minutes.
                  </p>
                  <a
                    href="tel:+14166398791"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium"
                    style={{ color: GREEN }}
                  >
                    <Phone className="w-4 h-4" />
                    Questions? Call (416) 639-8791
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="First name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-[#A6CE39] transition-colors"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-[#A6CE39] transition-colors"
                    />
                  </div>
                  <input
                    type="tel"
                    placeholder="Phone (optional — for a free consult call)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-[#A6CE39] transition-colors"
                  />
                  {status === 'error' && errorMsg && (
                    <div
                      className="flex items-center gap-2 text-sm rounded-lg px-4 py-3"
                      style={{ backgroundColor: 'rgba(239,68,68,0.15)', color: '#FCA5A5' }}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {errorMsg}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-[#102341] transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                    style={{ backgroundColor: GREEN }}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending your guide...
                      </>
                    ) : (
                      <>
                        Send Me the Free E-Book
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-white/40 text-center">
                    No spam, ever. We'll only email you the guide and occasional skin health tips.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pt-16 pb-8" style={{ backgroundColor: NAVY }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-6">
          <img src={FOOTER_LOGO} alt="Seamless Health" className="h-14 w-auto" />
          <img src={LEAFS_IMG} alt="Accreditations and awards" className="h-12 w-auto opacity-90" />
          <a
            href="#ebook"
            className="text-2xl md:text-3xl font-bold text-white hover:opacity-90 transition-opacity"
          >
            Subscribe to Access Exclusive Offers!
          </a>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a
              href="tel:+14166398791"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-[#102341]"
              style={{ backgroundColor: GREEN }}
            >
              <Phone className="w-4 h-4" />
              Call Us: (416) 639-8791
            </a>
            <a
              href="#ebook"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
            >
              Get the Free E-Book
            </a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-white/40">
            © Seamless Health {new Date().getFullYear()}. All rights reserved. Reproduction of the
            contents in any form is prohibited.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans antialiased" style={{ color: NAVY }}>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <About />
        <Downtime />
        <Steps />
        <Pricing />
        <Ebook />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
