'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Starfield from '@/components/Starfield';
import LaceDivider from '@/components/LaceDivider';
import { useReveal } from '@/hooks/useReveal';

// ─── Data ───────────────────────────────────────────────────────────────────

const HERO_IMAGES = ['hero-1.jpg', 'hero-2.jpg', 'hero-3.jpg', 'hero-4.jpg'];

const ARTWORKS = [
  { title: 'Little Sheperdess', medium: 'Archival Digital Print', price: 'A$280', image: 'art-1.jpg' },
  { title: 'Bound in Light',    medium: 'Archival Digital Print', price: 'A$260', image: 'art-2.jpg' },
  { title: 'Sleeping Angel',    medium: 'Archival Digital Print', price: 'A$240', image: 'art-3.jpg' },
  { title: 'Sailor Dream',      medium: 'Archival Digital Print', price: 'A$290', image: 'art-4.jpg' },
];

const PRODUCTS = [
  {
    name: 'Ribbon Rosette',
    tag: 'Accessories · One of a Kind',
    price: 'A$48',
    desc: 'Hand-assembled from vintage satin ribbons, polka-dot grosgrain, dried rosebuds and antique lace. Worn as a brooch or hair ornament. Each one is entirely unique.',
    icon: '✿',
  },
  {
    name: 'Lace Collar',
    tag: 'Wearable Art · Limited',
    price: 'A$135',
    desc: 'Delicate hand-sewn organza and lace collar with a soft ribbon tie closure. Layers of sheer fabric meet antique lace trim. Wearable as a garment or displayed as an object.',
    icon: '❧',
  },
];

const FILTERS = ['All Works', 'Digital Collage', 'Prints', 'One-of-a-Kind'];

const MARQUEE_TEXT =
  'Original Digital Collage ✦ Archival Edition Prints ✦ Handmade Ribbon Rosettes ✦ Lace Collars ✦ Bespoke Commissions ✦ Australian Studio     ';

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const [activeImage, setActiveImage] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImage((i) => (i + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setParallaxY(window.scrollY * 0.25);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex overflow-hidden">
      {/* Floating ornaments */}
      <span className="ornament ornament-1 pointer-events-none select-none absolute text-silver opacity-40 z-10 text-3xl" style={{ top: '18%', left: '6%' }}>✦</span>
      <span className="ornament ornament-2 pointer-events-none select-none absolute text-silver opacity-30 z-10 text-xl" style={{ top: '62%', left: '44%' }}>✧</span>
      <span className="ornament ornament-3 pointer-events-none select-none absolute text-silver opacity-25 z-10 text-2xl" style={{ top: '35%', left: '26%' }}>✦</span>

      {/* Left panel */}
      <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center px-12 lg:px-20 py-24 bg-antique">
        <p className="text-silver text-xs tracking-[0.3em] uppercase mb-6 font-body">
          Original Works &amp; Handmade Curiosities
        </p>
        <h1 className="font-script text-[6rem] lg:text-[7rem] leading-none text-ink mb-4">
          Play God
        </h1>
        <p className="font-display italic text-rose text-2xl mb-8 tracking-wide">
          — Art &amp; Curiosities —
        </p>
        <p className="font-body text-ink-soft text-lg leading-relaxed max-w-sm mb-10">
          An Australian studio making original digital collages, archival prints,
          handmade ribbon rosettes and lace collars. Each piece is slow work —
          assembled by hand, steeped in quiet beauty.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/gallery"
            className="font-body tracking-widest text-sm px-8 py-3 bg-ink text-antique hover:bg-ink-soft transition-colors duration-300"
          >
            Enter the Gallery
          </a>
          <a
            href="/shop"
            className="font-body tracking-widest text-sm px-8 py-3 border border-ink text-ink hover:bg-ink hover:text-antique transition-colors duration-300"
          >
            Shop All
          </a>
        </div>
      </div>

      {/* Right panel — crossfading images */}
      <div className="hidden md:block relative w-1/2 overflow-hidden">
        <div
          style={{ transform: `translateY(${parallaxY}px)`, transition: 'transform 0.1s linear', height: 'calc(100% + 80px)', position: 'absolute', inset: 0 }}
        >
          {HERO_IMAGES.map((img, i) => (
            <div
              key={img}
              className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
              style={{ opacity: i === activeImage ? 1 : 0 }}
            >
              <Image
                src={`/images/${img}`}
                alt=""
                fill
                className="object-cover"
                priority={i === 0}
                sizes="50vw"
              />
            </div>
          ))}
        </div>
        {/* Left vignette */}
        <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: 'radial-gradient(ellipse at left center, #faf6f1 0%, transparent 55%)' }} />
        {/* Bottom vignette */}
        <div className="absolute inset-0 z-10 pointer-events-none" style={{ background: 'linear-gradient(to top, #faf6f1 0%, transparent 30%)' }} />
      </div>
    </section>
  );
}

// ─── Marquee ─────────────────────────────────────────────────────────────────

function MarqueeRibbon() {
  const text = MARQUEE_TEXT.repeat(3);
  return (
    <div className="relative overflow-hidden bg-blush py-3" style={{ borderTop: '1px solid rgba(196,144,144,0.2)', borderBottom: '1px solid rgba(196,144,144,0.2)' }}>
      <div className="marquee-track flex whitespace-nowrap">
        <span className="font-display italic text-ink-soft text-xs tracking-[0.18em] pr-0">{text}</span>
        <span className="font-display italic text-ink-soft text-xs tracking-[0.18em] pr-0" aria-hidden="true">{text}</span>
      </div>
    </div>
  );
}

// ─── Ornamental Rule ─────────────────────────────────────────────────────────

function OrnamentalRule() {
  return (
    <div className="flex items-center gap-3 my-6">
      <div className="flex-1 h-px bg-silver opacity-50" />
      <span className="text-silver text-sm tracking-widest">✦ ✦ ✦</span>
      <div className="flex-1 h-px bg-silver opacity-50" />
    </div>
  );
}

// ─── Artwork Card ────────────────────────────────────────────────────────────

function ArtworkCard({ artwork }: { artwork: typeof ARTWORKS[number] }) {
  return (
    <div className="group relative flex flex-col">
      <div className="relative overflow-hidden aspect-[3/4] bg-parchment">
        <Image
          src={`/images/${artwork.image}`}
          alt={artwork.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 z-10">
          <p className="font-script text-antique text-3xl mb-1">{artwork.title}</p>
          <p className="font-body text-silver text-xs tracking-widest uppercase mb-4">{artwork.medium}</p>
          <a href="/shop" className="font-body text-xs tracking-widest text-silver border border-silver/50 px-4 py-2 self-start hover:bg-silver/10 transition-colors">
            View &amp; Purchase
          </a>
        </div>
      </div>
      <div className="pt-4 pb-2">
        <p className="font-display italic text-ink text-lg leading-snug">{artwork.title}</p>
        <p className="font-body text-rose text-sm mt-1">{artwork.price}</p>
      </div>
    </div>
  );
}

// ─── Gallery Preview ─────────────────────────────────────────────────────────

function GalleryPreview() {
  const [activeFilter, setActiveFilter] = useState('All Works');
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useReveal(sectionRef as React.RefObject<Element>);

  return (
    <section
      ref={sectionRef}
      className={`py-24 px-8 lg:px-20 max-w-7xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <p className="text-pewter text-xs tracking-[0.3em] uppercase font-body mb-2">The Collection</p>
      <h2 className="font-script text-6xl text-ink mb-2">Original Artworks</h2>
      <OrnamentalRule />

      {/* Filter tabs */}
      <div className="flex gap-8 mb-12">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`font-body text-sm tracking-widest pb-1 transition-colors duration-200 ${
              activeFilter === f
                ? 'text-ink border-b border-rose'
                : 'text-pewter hover:text-ink-soft'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Asymmetric masonry grid */}
      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'auto auto',
        }}
      >
        {ARTWORKS.map((art, i) => (
          <div
            key={art.title}
            style={
              i === 0 || i === 2
                ? { gridRow: 'span 2' }
                : {}
            }
          >
            <ArtworkCard artwork={art} />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-16">
        <a
          href="/gallery"
          className="font-body text-sm tracking-widest px-10 py-3 border border-ink text-ink hover:bg-ink hover:text-antique transition-colors duration-300"
        >
          View Full Collection
        </a>
      </div>
    </section>
  );
}

// ─── Shop Preview ────────────────────────────────────────────────────────────

function ShopPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useReveal(sectionRef as React.RefObject<Element>);

  return (
    <section
      ref={sectionRef}
      className={`py-24 px-8 lg:px-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-pewter text-xs tracking-[0.3em] uppercase font-body mb-2">Handmade &amp; Curated</p>
        <h2 className="font-script text-6xl text-ink mb-10">The Shop</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PRODUCTS.map((product) => (
            <div
              key={product.name}
              className="group relative flex flex-col border-t border-transparent hover:border-silver transition-all duration-500 pt-6 hover:-translate-y-2 hover:shadow-2xl hover:shadow-ink/5 bg-antique"
            >
              {/* Image placeholder */}
              <div
                className="relative w-full aspect-square flex items-center justify-center mb-6 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #f4ede4 0%, #f0d8d0 100%)' }}
              >
                <span className="font-script text-[7rem] text-rose/40 select-none">{product.icon}</span>
                <span className="absolute top-4 left-4 font-body text-[10px] tracking-[0.2em] uppercase text-pewter border border-silver/40 px-3 py-1 bg-antique/80">
                  Handmade
                </span>
              </div>

              <p className="font-body text-[10px] tracking-[0.25em] uppercase text-silver mb-2">{product.tag}</p>
              <h3 className="font-script text-4xl text-ink mb-3">{product.name}</h3>
              <p className="font-body italic text-ink-soft text-base leading-relaxed mb-4">{product.desc}</p>
              <p className="font-display italic text-ink text-xl mb-6">{product.price}</p>
              <button className="self-start font-body text-xs tracking-widest px-8 py-3 border border-ink text-ink hover:bg-ink hover:text-antique transition-colors duration-300">
                Add to Bag
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Editorial / About Strip ─────────────────────────────────────────────────

function EditorialStrip() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const leftVisible = useReveal(leftRef as React.RefObject<Element>);
  const rightVisible = useReveal(rightRef as React.RefObject<Element>);

  return (
    <section className="bg-parchment overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
        {/* Left image */}
        <div
          ref={leftRef}
          className={`relative transition-all duration-700 delay-0 ${leftVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
        >
          <Image
            src="/images/art-4.jpg"
            alt="The Artist"
            fill
            className="object-cover"
            style={{ filter: 'sepia(0.3) saturate(0.7)' }}
            sizes="50vw"
          />
          {/* Right edge fade into parchment */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to right, transparent 50%, #f4ede4 100%)' }}
          />
        </div>

        {/* Right text */}
        <div
          ref={rightRef}
          className={`relative z-10 flex flex-col justify-center px-12 lg:px-20 py-20 bg-parchment transition-all duration-700 delay-150 ${rightVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
        >
          <p className="text-pewter text-xs tracking-[0.3em] uppercase font-body mb-6">The Artist</p>
          <blockquote className="font-script text-4xl text-ink leading-snug border-l-2 border-rose pl-6 mb-8">
            "Making things slowly, with attention — that is the whole practice."
          </blockquote>
          <p className="font-body italic text-ink-soft text-lg leading-relaxed mb-10 max-w-sm">
            Play God is the studio of an Australian artist working at the intersection of
            archival print, textile and collage. Each work begins with old images —
            photographs, botanical illustrations, devotional prints — remade into
            something quietly strange and new.
          </p>
          <a
            href="/about"
            className="self-start font-body text-sm tracking-widest px-8 py-3 bg-ink text-antique hover:bg-ink-soft transition-colors duration-300"
          >
            Commission a Work
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter ───────────────────────────────────────────────────────────────

function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useReveal(sectionRef as React.RefObject<Element>);

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden bg-ink py-28 px-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      {/* Bokeh pseudo-layer via inline divs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 20% 40%, rgba(240,216,208,0.08) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 50% 60% at 80% 60%, rgba(200,204,212,0.07) 0%, transparent 70%)' }} />
      </div>

      {/* Decorative ornaments */}
      <span className="absolute top-8 left-10 font-script text-[6rem] text-silver/10 pointer-events-none select-none leading-none">✦</span>
      <span className="absolute bottom-8 right-10 font-script text-[6rem] text-silver/10 pointer-events-none select-none leading-none">✦</span>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="text-silver text-xs tracking-[0.3em] uppercase font-body mb-4">Stay Close</p>
        <h2 className="font-script text-5xl lg:text-6xl text-antique mb-4 leading-tight">
          New works. Quiet letters. First into the shop.
        </h2>
        <p className="font-body italic text-pewter text-lg mb-10">Sent rarely. Worth opening.</p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center max-w-md mx-auto border border-silver/20 rounded-full overflow-hidden bg-ink/60 backdrop-blur-sm"
        >
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-transparent text-antique font-body text-sm px-6 py-4 outline-none placeholder:text-pewter/60"
          />
          <button
            type="submit"
            className="font-body text-xs tracking-widest px-7 py-4 bg-blush text-ink hover:bg-deep-blush transition-colors duration-300 shrink-0"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

// ─── Ambient Background ───────────────────────────────────────────────────────

function AmbientBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 10% 20%, rgba(240,216,208,0.35) 0%, transparent 60%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 90% 80%, rgba(200,204,212,0.25) 0%, transparent 60%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 50% 50%, transparent 50%, rgba(250,246,241,0.1) 100%)' }} />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <Starfield />

      {/* Noise texture overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{ opacity: 0.03 }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      <div className="relative z-[2]">
        <Hero />
        <MarqueeRibbon />
        <GalleryPreview />
        <LaceDivider />
        <ShopPreview />
        <LaceDivider flipped />
        <EditorialStrip />
        <Newsletter />
      </div>
    </>
  );
}
