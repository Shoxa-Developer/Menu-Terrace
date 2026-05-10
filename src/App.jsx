import { useState, useEffect, useRef } from "react";
import { categories } from "./menuData";

/* ─── Card ─────────────────────────────────────────────── */
function MenuCard({ item }) {
  return (
    <div className="menu-card group">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
       <img className="w-full mb-5" src={item.image} alt="" />
      <span className="badge">{item.tag}</span>
      <h3 className="font-display text-lg text-cream/90 leading-tight mb-1">
        {item.name}
      </h3>
      <p className="text-[13px] text-muted leading-relaxed mb-4">{item.desc}</p>
      <div className="flex items-center justify-between">
        <span className="text-gold font-medium tracking-wide text-sm">
          {item.price} <span className="text-gold/50 text-xs">so'm</span>
        </span>
      </div>
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────── */
function Section({ cat }) {
  return (
    <section id={cat.id} className="py-16 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex items-end gap-4 mb-10">
          <span className="text-5xl leading-none">{cat.emoji}</span>
          <div>
            <h2 className="font-display text-4xl italic text-gold leading-none">
              {cat.label}
            </h2>
            <p className="text-[11px] tracking-[3px] uppercase text-muted/60 mt-1">
              {cat.subtitle}
            </p>
          </div>
          {/* decorative rule */}
          <div className="flex-1 mb-2 ml-4 h-px bg-gradient-to-r from-gold/20 to-transparent hidden sm:block" />
        </div>

        {/* Grid */}
        <div className="stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cat.items.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── App ───────────────────────────────────────────────── */
export default function App() {
  const [active, setActive] = useState(categories[0].id);
  const navRef = useRef(null);
  const observerRef = useRef(null);

  /* Intersection observer — highlight nav on scroll */
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    categories.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  /* Scroll to section */
  const scrollTo = (id) => {
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    const navH = navRef.current?.offsetHeight ?? 80;
    const top = el.getBoundingClientRect().top + window.scrollY - navH - 8;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* ══ HERO HEADER ══════════════════════════════════════ */}
      <header className="relative text-center pt-16 pb-10 px-4 overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        </div>

        {/* Logo ring */}
        <div className="relative mx-auto mb-5 w-24 h-24">
          <img src="/image1.png" alt="" />
          {/* outer ring */}
        </div>

        {/* Name */}
        <h1 className="font-display text-6xl sm:text-7xl tracking-[6px] uppercase text-gold">
          Art Suzani Terrace
        </h1>
        <p className="mt-1 text-[11px] tracking-[6px] uppercase text-muted">
          Bar & Terrace
        </p>

        {/* Ornament */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/30" />
          <span className="text-gold/40 text-xs">✦</span>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/30" />
        </div>
      </header>

      {/* ══ STICKY NAV ══════════════════════════════════════ */}
      <nav
        ref={navRef}
        className="sticky top-0 z-50 bg-ink/95 backdrop-blur-md border-b border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto px-2 sm:px-8">
          <div className="flex items-center overflow-x-auto scrollbar-none justify-start sm:justify-center">
            {categories.map(({ id, label, emoji }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`nav-link ${active === id ? "active" : ""}`}
              >
                <span className="text-base">{emoji}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ══ SECTIONS ════════════════════════════════════════ */}
      <main>
        {categories.map((cat) => (
          <Section key={cat.id} cat={cat} />
        ))}
      </main>

      {/* ══ FOOTER ══════════════════════════════════════════ */}
      <footer className="text-center py-12 border-t border-white/[0.04]">
        <p className="font-display italic text-muted/50 text-base">
          "Good food, good wine, that is the good life."
        </p>
        <div className="flex items-center justify-center gap-4 mt-4">
          <div className="h-px w-12 bg-gold/20" />
          <span className="text-gold/30 text-[10px]">✦</span>
          <div className="h-px w-12 bg-gold/20" />
        </div>
        <p className="text-[11px] tracking-[3px] uppercase text-muted/30 mt-4">
          © 2025 ArtSuzaniTerrace Bar & Terrace
        </p>
      </footer>
    </div>
  );
}
