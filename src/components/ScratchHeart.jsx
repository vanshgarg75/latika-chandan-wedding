import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';

// Classic, symmetrical heart path shared by both the SVG and Canvas foil
const HEART_PATH =
  'M 140 236 C 140 236, 24 164, 24 86 C 24 42, 58 18, 96 18 C 118 18, 134 32, 140 48 C 146 32, 162 18, 184 18 C 222 18, 256 42, 256 86 C 256 164, 140 236, 140 236 Z';

// Sparkle positions inside and around the heart
const SHIMMER_STARS = [
  { x: 24, y: 28, size: 16, delay: 0.0 },
  { x: 76, y: 26, size: 14, delay: 0.08 },
  { x: 50, y: 16, size: 12, delay: 0.14 },
  { x: 18, y: 52, size: 11, delay: 0.1 },
  { x: 82, y: 50, size: 15, delay: 0.05 },
  { x: 32, y: 72, size: 13, delay: 0.18 },
  { x: 68, y: 72, size: 12, delay: 0.12 },
  { x: 50, y: 84, size: 15, delay: 0.2 },
  { x: 38, y: 38, size: 10, delay: 0.22 },
  { x: 64, y: 38, size: 11, delay: 0.16 },
  { x: 28, y: 56, size: 9, delay: 0.25 },
  { x: 72, y: 58, size: 10, delay: 0.28 },
];

export default function ScratchHeart() {
  const canvasRef = useRef(null);
  const heartBoxRef = useRef(null);
  const dateRef = useRef(null);
  const sheenRef = useRef(null);

  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const initialHeartPixelsRef = useRef(1);

  const [revealed, setRevealed] = useState(false);

  const width = 280;
  const height = 260;
  const scale = 2; // 2x resolution for crisp edges on mobile screens

  // Draw the metallic gold heart foil on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    ctx.save();
    ctx.scale(scale, scale);

    const heart = new Path2D(HEART_PATH);
    ctx.clip(heart);

    // Rich champagne-gold metallic gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#ebd8ad');
    grad.addColorStop(0.35, '#cfa861');
    grad.addColorStop(0.65, '#e5cc93');
    grad.addColorStop(1, '#bd934b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal satin sheen
    const gloss = ctx.createLinearGradient(0, 0, width, height * 0.8);
    gloss.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    gloss.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
    gloss.addColorStop(0.55, 'rgba(255, 255, 255, 0.22)');
    gloss.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gloss;
    ctx.fillRect(0, 0, width, height);

    // Fine glitter speckles on the foil
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle =
        i % 2 === 0
          ? 'rgba(255, 250, 235, 0.45)'
          : 'rgba(145, 108, 45, 0.18)';
      ctx.beginPath();
      ctx.arc(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 1.6 + 0.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Prompt text centered on the foil
    ctx.fillStyle = '#fffdf8';
    ctx.shadowColor = 'rgba(110, 82, 34, 0.35)';
    ctx.shadowBlur = 4;
    ctx.font = '600 12px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', width / 2, height / 2 - 12);
    ctx.font = 'italic 18px "Cormorant Garamond", serif';
    ctx.fillText('to reveal the date', width / 2, height / 2 + 12);
    ctx.restore();

    // Measure exact opaque pixels inside the heart for accurate percentage tracking
    const data = ctx.getImageData(0, 0, width * scale, height * scale).data;
    let opaque = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] > 20) opaque++;
    }
    initialHeartPixelsRef.current = Math.max(1, opaque);
  }, []);

  // Trigger shimmer burst + gentle date pop when revealed
  useEffect(() => {
    if (!revealed) return;

    const ctx = gsap.context(() => {
      // 1. Soft celebratory pop on the revealed date
      gsap.fromTo(
        dateRef.current,
        { scale: 0.85 },
        { scale: 1, duration: 0.7, ease: 'back.out(1.8)' }
      );

      // 2. Golden shimmer light sweep across the heart (repeats gently)
      gsap.fromTo(
        sheenRef.current,
        { x: -240, opacity: 0.9 },
        {
          x: 340,
          opacity: 0.9,
          duration: 1.5,
          ease: 'power2.inOut',
          repeat: -1,
          repeatDelay: 2.2,
        }
      );

      // 3. Burst & twinkle golden stars inside the heart
      gsap.fromTo(
        '.shimmer-star',
        { scale: 0, opacity: 0, rotation: -45 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: 'back.out(2)',
          onComplete: () => {
            // Continuous gentle twinkling shimmer
            gsap.to('.shimmer-star', {
              scale: 0.55,
              opacity: 0.35,
              rotation: 25,
              duration: 1.1,
              stagger: { each: 0.12, repeat: -1, yoyo: true },
              ease: 'sine.inOut',
            });
          },
        }
      );
    }, heartBoxRef);

    return () => ctx.revert();
  }, [revealed]);

  const getPointerPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * width,
      y: ((clientY - rect.top) / rect.height) * height,
    };
  };

  const checkRevealProgress = () => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const data = ctx.getImageData(0, 0, width * scale, height * scale).data;

    let remaining = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] > 20) remaining++;
    }

    const scratchedRatio = 1 - remaining / initialHeartPixelsRef.current;
    // Automatically reveal the full heart once ~40% is scratched
    if (scratchedRatio >= 0.4) {
      setRevealed(true);
    }
  };

  const scratch = (e) => {
    if (!isDrawingRef.current || revealed) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getPointerPos(e);

    ctx.save();
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Check progress live every 8 strokes so it auto-reveals smoothly mid-scratch
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      checkRevealProgress();
    }
  };

  const handleStart = (e) => {
    if (revealed) return;
    isDrawingRef.current = true;
    scratch(e);
  };

  const handleEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    checkRevealProgress();
  };

  return (
    <section className="relative px-6 py-12 text-center">
      <p className="font-sans text-[10px] font-semibold tracking-[0.28em] text-[#c6a15b] uppercase">
        Save The Date
      </p>
      <h3 className="mt-2 font-script text-4xl text-[#4c6449]">
        Scratch to Reveal
      </h3>

      {/* Heart Container */}
      <div
        ref={heartBoxRef}
        className="relative mx-auto mt-6 flex h-[260px] w-[280px] items-center justify-center"
      >
        {/* Underlying Refined Blush Heart + Clipped Golden Shimmer Sweep */}
        <svg
          viewBox="0 0 280 260"
          className="absolute inset-0 h-full w-full drop-shadow-[0_10px_24px_rgba(198,161,91,0.28)]"
        >
          <defs>
            <linearGradient id="heartBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fdf2f4" />
              <stop offset="55%" stopColor="#fae3e8" />
              <stop offset="100%" stopColor="#f5d5dc" />
            </linearGradient>

            <linearGradient id="shimmerSweep" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(255,248,225,0.75)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            <clipPath id="heartClip">
              <path d={HEART_PATH} />
            </clipPath>
          </defs>

          {/* Main Heart Fill & Gold Rim */}
          <path
            d={HEART_PATH}
            fill="url(#heartBgGrad)"
            stroke="#c6a15b"
            strokeWidth="2.5"
          />

          {/* Delicate Inner Gold Outline */}
          <path
            d={HEART_PATH}
            fill="none"
            stroke="#e7d19f"
            strokeWidth="1"
            transform="translate(140 128) scale(0.92) translate(-140 -128)"
          />

          {/* Animated Golden Shimmer Sweep (visible after reveal) */}
          {revealed && (
            <g clipPath="url(#heartClip)">
              <rect
                ref={sheenRef}
                x="0"
                y="-40"
                width="95"
                height="340"
                fill="url(#shimmerSweep)"
                transform="rotate(22 140 130)"
              />
            </g>
          )}
        </svg>

        {/* Date Text Inside Heart */}
        <div
          ref={dateRef}
          className="relative z-10 flex flex-col items-center justify-center px-6 pb-3 text-center select-none"
        >
          <span className="font-serif text-5xl font-bold leading-none text-[#4c6449]">
            {weddingData.displayDate.day}
          </span>
          <span className="mt-1 font-serif text-xl font-semibold tracking-[0.16em] text-[#c97c8c] uppercase">
            {weddingData.displayDate.month}
          </span>
          <span className="mt-0.5 font-sans text-xs font-medium tracking-[0.26em] text-[#7a9975]">
            {weddingData.displayDate.year}
          </span>
        </div>

        {/* Golden Sparkle Stars Overlay (bursts & twinkles on reveal) */}
        {revealed && (
          <div className="pointer-events-none absolute inset-0 z-30">
            {SHIMMER_STARS.map((star, idx) => (
              <svg
                key={idx}
                viewBox="0 0 24 24"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                }}
                className="shimmer-star absolute -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_6px_rgba(231,209,159,0.95)]"
              >
                <path
                  d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z"
                  fill={idx % 2 === 0 ? '#d4af37' : '#fff7dc'}
                />
              </svg>
            ))}
          </div>
        )}

        {/* Scratchable Gold Foil Canvas (2x Retina resolution) */}
        <canvas
          ref={canvasRef}
          width={width * scale}
          height={height * scale}
          onMouseDown={handleStart}
          onMouseMove={scratch}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={scratch}
          onTouchEnd={handleEnd}
          className={`absolute inset-0 z-20 h-full w-full cursor-pointer touch-none transition-all duration-700 ${
            revealed
              ? 'pointer-events-none scale-105 opacity-0'
              : 'scale-100 opacity-100'
          }`}
        />
      </div>

      {/* Reveal Status */}
      <p className="mt-4 flex items-center justify-center gap-1.5 font-serif text-sm italic text-[#6d7f6b]">
        {revealed ? (
          <>
            <Sparkles className="h-4 w-4 text-[#c6a15b]" />
            We can&apos;t wait to celebrate with you!
          </>
        ) : (
          'Rub gently on the golden heart above'
        )}
      </p>
    </section>
  );
}