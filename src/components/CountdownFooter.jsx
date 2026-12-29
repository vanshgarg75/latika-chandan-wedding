import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { weddingData } from '../data/weddingData';

const TARGET_DATE = new Date('2027-01-24T16:00:00+05:30').getTime();

// Ambient watercolor butterflies fluttering above the fountain
const AMBIENT_BUTTERFLIES = [
  { id: 1, top: '16%', left: '18%', size: 44, bgPos: '0% 0%', duration: 7.5 },
  { id: 2, top: '24%', left: '68%', size: 46, bgPos: '100% 0%', duration: 8.5 },
  { id: 3, top: '36%', left: '43%', size: 38, bgPos: '0% 100%', duration: 7 },
];

// Subtle shimmering water sparkles over the center fountain
const FOUNTAIN_SPARKLES = [
  { id: 1, x: -16, delay: 0, duration: 1.8 },
  { id: 2, x: -6, delay: 0.4, duration: 1.5 },
  { id: 3, x: 4, delay: 0.8, duration: 1.7 },
  { id: 4, x: 15, delay: 0.2, duration: 1.9 },
  { id: 5, x: -10, delay: 1.1, duration: 1.6 },
  { id: 6, x: 10, delay: 0.6, duration: 1.5 },
];

function getTimeLeft() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownFooter() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const footerRef = useRef(null);

  // Live 1-second countdown timer
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Ambient fountain shimmer + fluttering butterflies
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Soft wing-flutter pulse
      gsap.to('.footer-butterfly-wing', {
        scaleX: 0.72,
        duration: 0.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.14,
      });

      // Gentle drifting flight above the fountain
      AMBIENT_BUTTERFLIES.forEach((b, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        gsap.to(`.footer-butterfly-${b.id}`, {
          x: dir * 48,
          y: -24,
          rotation: dir * 10,
          duration: b.duration / 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Fountain water mist shimmer
      gsap.to('.fountain-mist', {
        opacity: 0.65,
        scale: 1.08,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Cascading water sparkles
      FOUNTAIN_SPARKLES.forEach((s) => {
        gsap.fromTo(
          `.fountain-drop-${s.id}`,
          { y: -14, opacity: 0, scale: 0.5 },
          {
            y: 38,
            opacity: 0.9,
            scale: 1,
            duration: s.duration,
            delay: s.delay,
            repeat: -1,
            ease: 'power1.in',
          }
        );
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINS', value: timeLeft.mins },
    { label: 'SECS', value: timeLeft.secs },
  ];

  const bride = weddingData?.couple?.bride || 'Latika';
  const groom = weddingData?.couple?.groom || 'Chandan';

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-transparent pt-10 text-center"
    >
      {/* 1. LIVE COUNTDOWN ARCHES */}
      <div className="relative z-10 px-6 pb-4">
        <div className="mx-auto grid max-w-[350px] grid-cols-4 gap-2.5">
          {units.map((u) => (
            <div
              key={u.label}
              className="flex flex-col items-center justify-center rounded-t-full border border-[#e3d2c3] bg-[#fdfaf5]/95 px-2 py-4 shadow-[0_6px_18px_rgba(110,85,70,0.08)]"
            >
              <span className="font-serif text-2xl font-medium text-[#4c6449]">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="mt-1 font-sans text-[9px] font-semibold tracking-[0.18em] text-[#7c8c77]">
                {u.label}
              </span>
            </div>
          ))}
        </div>

        {/* Heart Divider */}
        <div className="my-8 flex items-center justify-center gap-3">
          <span className="h-[1px] w-14 bg-[#dcc5b4]" />
          <span className="text-sm text-[#d48b99]">♡</span>
          <span className="h-[1px] w-14 bg-[#dcc5b4]" />
        </div>

        {/* 2. THANK YOU MESSAGE */}
        <h2 className="font-script text-5xl text-[#4c6449]">Thank You</h2>
        <p className="mx-auto mt-3 max-w-[310px] font-serif text-sm italic leading-relaxed text-[#6b5d54]">
          Your presence and blessings mean the world to us as we begin this
          beautiful new chapter together.
        </p>

        <p className="mt-5 font-serif text-lg tracking-wide text-[#4c6449]">
          {bride} &amp; {groom}
        </p>
        <p className="mt-1 font-sans text-[10px] font-semibold tracking-[0.22em] text-[#7f8f7a] uppercase">
          With Love from Garg &amp; Singla Families
        </p>
      </div>

      {/* 3. SEAMLESS COURTYARD FOUNTAIN FINALE */}
      <div className="relative mt-2 h-[380px] w-full overflow-hidden">
        {/* Courtyard Artwork with transparent top mask (zero hard line) */}
        <div
          className="absolute inset-0 bg-cover bg-bottom"
          style={{
            backgroundImage: "url('/images/courtyard.webp')",
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 44%, black 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 44%, black 100%)',
          }}
        />

        {/* Animated Fountain Water Mist & Sparkles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[48%] left-1/2 z-10 -translate-x-1/2"
        >
          <div className="fountain-mist h-16 w-24 rounded-full bg-radial from-white/70 via-[#fff9f2]/30 to-transparent opacity-30 blur-md" />
          {FOUNTAIN_SPARKLES.map((s) => (
            <span
              key={s.id}
              className={`fountain-drop-${s.id} absolute top-0 left-1/2 h-1.5 w-1.5 rounded-full bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.95)]`}
              style={{ marginLeft: `${s.x}px` }}
            />
          ))}
        </div>

        {/* Ambient Watercolor Butterflies Fluttering Above the Fountain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
        >
          {AMBIENT_BUTTERFLIES.map((b) => (
            <div
              key={b.id}
              className={`footer-butterfly-${b.id} absolute`}
              style={{ top: b.top, left: b.left, width: b.size, height: b.size }}
            >
              <div
                className="footer-butterfly-wing h-full w-full bg-no-repeat opacity-95 mix-blend-multiply drop-shadow-[0_3px_6px_rgba(120,90,80,0.18)]"
                style={{
                  backgroundImage: "url('/images/butterflies.webp')",
                  backgroundSize: '200% 200%',
                  backgroundPosition: b.bgPos,
                }}
              />
            </div>
          ))}
        </div>

        {/* Subtle Closing Pill at the Bottom */}
        <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center">
          <span className="rounded-full border border-[#d8c3b3]/80 bg-[#fdfaf5]/85 px-5 py-1.5 font-sans text-[9px] font-semibold tracking-[0.24em] text-[#5c5048] uppercase shadow-sm backdrop-blur-xs">
            {bride} &amp; {groom} • 24 Jan 2027
          </span>
        </div>
      </div>
    </footer>
  );
}
