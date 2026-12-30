import { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Uses all 4 watercolor butterflies from public/images/butterflies.png (2x2 grid)
// Spaced from top to bottom so they also flutter over the Wedding Ceremony card
const BUTTERFLIES = [
  { id: 1, top: '7%', left: '10%', size: 54, bgPos: '0% 0%', duration: 9 },
  { id: 2, top: '33%', left: '74%', size: 50, bgPos: '100% 0%', duration: 11 },
  { id: 3, top: '61%', left: '12%', size: 56, bgPos: '0% 100%', duration: 10 },
  { id: 4, top: '85%', left: '72%', size: 52, bgPos: '100% 100%', duration: 10.5 },
];

// Soft falling blush petals & muted sage leaves
const FALLING_ITEMS = [
  { id: 1, type: 'petal', left: '8%', size: 14, delay: 0, duration: 13 },
  { id: 2, type: 'leaf', left: '20%', size: 15, delay: 2.2, duration: 15 },
  { id: 3, type: 'petal', left: '34%', size: 12, delay: 4.5, duration: 12 },
  { id: 4, type: 'leaf', left: '48%', size: 16, delay: 1.1, duration: 16 },
  { id: 5, type: 'petal', left: '62%', size: 13, delay: 3.4, duration: 14 },
  { id: 6, type: 'leaf', left: '76%', size: 14, delay: 5.6, duration: 15 },
  { id: 7, type: 'petal', left: '88%', size: 15, delay: 0.8, duration: 13 },
  { id: 8, type: 'petal', left: '14%', size: 11, delay: 6.2, duration: 14 },
  { id: 9, type: 'leaf', left: '54%', size: 13, delay: 7.5, duration: 16 },
  { id: 10, type: 'petal', left: '82%', size: 12, delay: 4.0, duration: 12 },
];

export default function CelebrationAmbience() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Measure full height of The Celebrations section so petals reach the Wedding card
      const fallHeight = (containerRef.current?.offsetHeight || 1700) + 60;

      // 1. Soft wing-flutter pulse on each watercolor butterfly
      gsap.to('.watercolor-butterfly', {
        scaleX: 0.72,
        duration: 0.32,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.12,
      });

      // 2. Gentle drifting flight path for each butterfly
      BUTTERFLIES.forEach((b, idx) => {
        const el = `.butterfly-${b.id}`;
        const direction = idx % 2 === 0 ? 1 : -1;

        gsap.to(el, {
          x: direction * 85,
          y: -38,
          rotation: direction * 12,
          duration: b.duration / 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // 3. Continuous falling petals & sage leaves across the entire section
      FALLING_ITEMS.forEach((item) => {
        const el = `.falling-${item.id}`;

        gsap.fromTo(
          el,
          { y: -40, opacity: 0 },
          {
            y: fallHeight,
            opacity: 0.78,
            duration: item.duration,
            delay: item.delay,
            repeat: -1,
            ease: 'none',
          }
        );

        gsap.to(el, {
          x: item.id % 2 === 0 ? 28 : -28,
          rotation: item.id % 2 === 0 ? 160 : -160,
          duration: 3.2 + (item.id % 3),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {/* Falling Blush Petals & Sage Leaves */}
      {FALLING_ITEMS.map((item) => (
        <div
          key={item.id}
          className={`falling-${item.id} absolute top-0`}
          style={{ left: item.left, width: item.size, height: item.size }}
        >
          {item.type === 'petal' ? (
            <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-xs">
              <path
                d="M12 2 C17 5, 20 12, 16 19 C13 22, 9 21, 7 17 C4 11, 7 5, 12 2 Z"
                fill="#f1c5cf"
                fillOpacity="0.8"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-xs">
              <path
                d="M4 20 C6 10, 12 4, 20 4 C19 12, 14 18, 4 20 Z"
                fill="#9db49a"
                fillOpacity="0.72"
              />
              <path
                d="M5 19 Q12 12 19 5"
                stroke="#7a9477"
                strokeWidth="1"
                fill="none"
                strokeOpacity="0.6"
              />
            </svg>
          )}
        </div>
      ))}

      {/* 4 Watercolor Butterflies (auto-split from butterflies.png) */}
      {BUTTERFLIES.map((b) => (
        <div
          key={b.id}
          className={`butterfly-${b.id} absolute`}
          style={{ top: b.top, left: b.left, width: b.size, height: b.size }}
        >
          <div
            className="watercolor-butterfly h-full w-full bg-no-repeat opacity-95 mix-blend-multiply drop-shadow-[0_3px_5px_rgba(120,90,80,0.18)]"
            style={{
              backgroundImage: "url('/images/butterflies.webp')",
              backgroundSize: '200% 200%',
              backgroundPosition: b.bgPos,
            }}
          />
        </div>
      ))}
    </div>
  );
}
