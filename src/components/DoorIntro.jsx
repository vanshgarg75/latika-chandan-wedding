import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const ENTRANCE_ASSETS = {
  doors: '/images/doors.webp',
  curtains: '/images/curtains.webp',
  medallion: '/images/medallion.webp',
  courtyard: '/images/courtyard.webp',
};

export default function DoorIntro({ onStartOpen, onComplete }) {
  const containerRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const medallionRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const leftShadowRef = useRef(null);
  const rightShadowRef = useRef(null);

  const [assetsReady, setAssetsReady] = useState(false);
  const [hasTapped, setHasTapped] = useState(false);

  // Preload all 4 entrance images before allowing the guest to tap
  useEffect(() => {
    let cancelled = false;

    const preloadImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        if (img.complete) {
          resolve();
        } else {
          img.onload = resolve;
          img.onerror = resolve;
        }
      });

    const safetyTimer = setTimeout(() => {
      if (!cancelled) setAssetsReady(true);
    }, 6000);

    Promise.all(Object.values(ENTRANCE_ASSETS).map(preloadImage)).then(() => {
      clearTimeout(safetyTimer);
      if (!cancelled) setAssetsReady(true);
    });

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
    };
  }, []);

  const handleOpen = () => {
    if (!assetsReady || hasTapped) return;
    setHasTapped(true);

    onStartOpen();

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    // 1. Fade out the "Tap to Open" plaque
    tl.to(medallionRef.current, {
      scale: 0.78,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',
    })
      // 2. Swing both carved doors open in 3D
      .to(
        leftDoorRef.current,
        {
          rotateY: -108,
          duration: 1.45,
          ease: 'power2.inOut',
        },
        '-=0.1'
      )
      .to(
        rightDoorRef.current,
        {
          rotateY: 108,
          duration: 1.45,
          ease: 'power2.inOut',
        },
        '<'
      )
      // 3. Fold & gather each curtain as one cohesive silk piece
      .to(
        [leftShadowRef.current, rightShadowRef.current],
        {
          opacity: 1,
          duration: 1.2,
          ease: 'sine.inOut',
        },
        '-=0.7'
      )
      .to(
        leftCurtainRef.current,
        {
          scaleX: 0.16,
          xPercent: -12,
          rotateY: 28,
          skewX: -7,
          borderBottomRightRadius: '55% 35%',
          duration: 1.85,
          ease: 'power2.inOut',
        },
        '<'
      )
      .to(
        rightCurtainRef.current,
        {
          scaleX: 0.16,
          xPercent: 12,
          rotateY: -28,
          skewX: 7,
          borderBottomLeftRadius: '55% 35%',
          duration: 1.85,
          ease: 'power2.inOut',
        },
        '<'
      )
      // 4. Softly tuck the gathered curtains away & clear overlay
      .to(
        leftCurtainRef.current,
        {
          xPercent: -110,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.in',
        },
        '-=0.25'
      )
      .to(
        rightCurtainRef.current,
        {
          xPercent: 110,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.in',
        },
        '<'
      )
      .to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.25,
          ease: 'power1.out',
        },
        '-=0.2'
      );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-40 mx-auto flex h-[100dvh] w-full max-w-[440px] items-center justify-center overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      {/* LAYER 1: Two Unified Watercolor Silk Curtains */}
      <div
        ref={leftCurtainRef}
        className="absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden bg-[#f5e4e1] will-change-transform"
        style={{
          transformOrigin: 'top left',
          transformStyle: 'preserve-3d',
          backgroundImage: `url('${ENTRANCE_ASSETS.curtains}')`,
          backgroundSize: '200% 100%',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
          boxShadow: '10px 0 26px rgba(79, 67, 61, 0.22)',
        }}
      >
        <div
          ref={leftShadowRef}
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(95,68,58,0.22) 0%, rgba(255,250,246,0.12) 14%, rgba(95,68,58,0.2) 28%)',
          }}
        />
      </div>

      <div
        ref={rightCurtainRef}
        className="absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden bg-[#f5e4e1] will-change-transform"
        style={{
          transformOrigin: 'top right',
          transformStyle: 'preserve-3d',
          backgroundImage: `url('${ENTRANCE_ASSETS.curtains}')`,
          backgroundSize: '200% 100%',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          boxShadow: '-10px 0 26px rgba(79, 67, 61, 0.22)',
        }}
      >
        <div
          ref={rightShadowRef}
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(95,68,58,0.22) 0%, rgba(255,250,246,0.12) 14%, rgba(95,68,58,0.2) 28%)',
          }}
        />
      </div>

      {/* LAYER 2: Dusty Sage Double Doors */}
      <div
        ref={leftDoorRef}
        className="absolute inset-y-0 left-0 z-20 w-1/2 bg-[#9bb196] shadow-2xl"
        style={{
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          backgroundImage: `url('${ENTRANCE_ASSETS.doors}')`,
          backgroundSize: '200% 100%',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div
        ref={rightDoorRef}
        className="absolute inset-y-0 right-0 z-20 w-1/2 bg-[#9bb196] shadow-2xl"
        style={{
          transformOrigin: 'right center',
          transformStyle: 'preserve-3d',
          backgroundImage: `url('${ENTRANCE_ASSETS.doors}')`,
          backgroundSize: '200% 100%',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* LAYER 3: Ornate Antique Gold & Rose Medallion Button */}
      <button
        ref={medallionRef}
        onClick={handleOpen}
        disabled={!assetsReady}
        aria-label="Tap to open wedding invitation"
        className="group relative z-30 flex h-52 w-52 cursor-pointer flex-col items-center justify-center bg-transparent transition-transform duration-300 hover:scale-105 active:scale-95 disabled:cursor-wait"
      >
        <img
          src={ENTRANCE_ASSETS.medallion}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(45,42,38,0.34)]"
        />

        <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
          <span className="font-script text-[42px] leading-none text-[#8f6a3e] drop-shadow-[0_1px_1px_rgba(255,250,240,0.9)]">
            L<span className="mx-0.5 font-serif text-2xl italic">&amp;</span>C
          </span>

          <svg
            viewBox="0 0 80 14"
            className="my-1.5 w-14 text-[#b08956]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 7 C14 7, 18 2, 26 7 C32 11, 37 5, 40 3 C43 5, 48 11, 54 7 C62 2, 66 7, 76 7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="40" cy="9.5" r="1.4" fill="currentColor" />
          </svg>

          <span className="font-serif text-[11px] font-semibold tracking-[0.2em] text-[#7a5b38] uppercase">
            Tap to Open
          </span>

          <svg
            viewBox="0 0 40 10"
            className="mt-1 w-7 text-[#b08956]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 5 H15 M25 5 H36 M20 2 L22 5 L20 8 L18 5 Z"
              stroke="currentColor"
              strokeWidth="1"
              fill="currentColor"
            />
          </svg>
        </div>
      </button>

      {/* LAYER 4: Soft Ivory Loader Curtain (fades out once doors & curtains are ready) */}
      <div
        className={`pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#f8f3eb] transition-opacity duration-500 ${
          assetsReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="animate-pulse font-script text-5xl text-[#8f6a3e]">
          L &amp; C
        </span>
        <span className="mt-3 font-sans text-[10px] font-semibold tracking-[0.26em] text-[#7a6b5d] uppercase">
          Preparing Invitation...
        </span>
      </div>
    </div>
  );
}
