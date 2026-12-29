import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DoorIntro from './components/DoorIntro';
import MusicPlayer from './components/MusicPlayer';
import InvitationArch from './components/InvitationArch';
import ScratchHeart from './components/ScratchHeart';
import CeremoniesSection from './components/CeremoniesSection';
import CountdownFooter from './components/CountdownFooter';
import { weddingData } from './data/weddingData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [doorsRemoved, setDoorsRemoved] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const heroSectionRef = useRef(null);
  const heroBgRef = useRef(null);
  const audioRef = useRef(null);

  // Lock scrolling while the doors are closed, then refresh ScrollTrigger once unlocked
  useEffect(() => {
    if (!doorsRemoved) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
      setTimeout(() => ScrollTrigger.refresh(), 100);
    }
    return () => document.body.classList.remove('no-scroll');
  }, [doorsRemoved]);

  const handleStartOpen = () => {
    setHasOpened(true);

    // Start background music from the 33rd second
    if (audioRef.current) {
      audioRef.current.currentTime = 33;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    // Smooth zoom into the royal courtyard as the curtains fold back
    gsap.fromTo(
      heroBgRef.current,
      { scale: 1.14 },
      {
        scale: 1,
        duration: 2.8,
        delay: 1.0,
        ease: 'power2.out',
      }
    );

    // Animate courtyard text elements ONE BY ONE as the curtains clear
    const items = heroSectionRef.current?.querySelectorAll('.hero-stagger');
    if (items?.length) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 22, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.32,
          delay: 2.1,
          ease: 'power2.out',
        }
      );
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#efe7dc]">
      {/* Background Audio Element (starts and loops from 0:33) */}
      <audio
        ref={audioRef}
        src={weddingData.audioPath}
        preload="metadata"
        onEnded={() => {
          if (audioRef.current) {
            audioRef.current.currentTime = 33;
            audioRef.current.play().catch(() => {});
          }
        }}
      />

      <main className="invite-shell">
        {/* Tap-to-Open Doors & Curtains Overlay */}
        {!doorsRemoved && (
          <DoorIntro
            onStartOpen={handleStartOpen}
            onComplete={() => setDoorsRemoved(true)}
          />
        )}

        {/* 1. ROYAL COURTYARD HERO ENTRANCE */}
        <section
          ref={heroSectionRef}
          className="relative flex h-[100dvh] min-h-[660px] flex-col items-center justify-between overflow-hidden px-6 pt-16 pb-10 text-center"
        >
          {/* Courtyard Artwork Background (zooms smoothly) */}
          <div
            ref={heroBgRef}
            className="pointer-events-none absolute inset-0 bg-[#fbf5f2] bg-cover bg-center"
            style={{ backgroundImage: "url('/images/courtyard.webp')" }}
          />
          {/* Seamless bottom fade from courtyard into the ivory parchment canvas */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent via-[#f8f3eb]/75 to-[#f8f3eb]" />

          {/* Soft readability glow behind the names */}
          <div className="pointer-events-none absolute inset-x-0 top-12 h-[54%] bg-radial from-[#fffaf6]/80 via-[#fffaf6]/35 to-transparent" />

          {/* Upper Text Block — each element reveals one by one */}
          <div className="relative z-10 mt-6 flex flex-col items-center">
            {/* 1. Hindi Invocations */}
            <div className="hero-stagger space-y-0.5 font-hindi text-[11px] font-semibold tracking-wide text-[#5d7759] opacity-0">
              {weddingData.invocations.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {/* 2. Intro line */}
            <p className="hero-stagger mt-4 font-serif text-sm italic tracking-wide text-[#7c6e5c] opacity-0">
              Together with their families
            </p>

            {/* 3, 4, 5. Couple Names (one by one) */}
            <h1 className="mt-2 flex flex-col items-center font-script text-6xl leading-none text-[#4c6449] drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
              <span className="hero-stagger block opacity-0">
                {weddingData.couple.bride}
              </span>
              <span className="hero-stagger my-1 block font-serif text-3xl italic text-[#c6a15b] opacity-0">
                &amp;
              </span>
              <span className="hero-stagger block opacity-0">
                {weddingData.couple.groom}
              </span>
            </h1>

            {/* 6. Subtitle */}
            <p className="hero-stagger mt-3 font-sans text-[10px] font-semibold tracking-[0.28em] text-[#8d7653] uppercase opacity-0">
              Are Getting Married
            </p>
          </div>

          {/* 7. Bottom Scroll Pill */}
          <div className="hero-stagger relative z-10 mb-2 opacity-0">
            <span className="inline-block animate-bounce rounded-full border border-[#c6a15b]/60 bg-[#fbf9f4]/90 px-5 py-1.5 font-sans text-[10px] font-semibold tracking-[0.24em] text-[#4c6449] uppercase shadow-sm backdrop-blur-sm">
              Scroll ↓
            </span>
          </div>
        </section>

        {/* 2. FORMAL INVITATION ARCH */}
        <InvitationArch />

        {/* 3. INTERACTIVE SCRATCH-TO-REVEAL HEART */}
        <ScratchHeart />

        {/* 4. SCROLL-TRIGGERED CEREMONY CARDS + GOOGLE MAPS */}
        <CeremoniesSection />

        {/* 5. LIVE COUNTDOWN & THANK YOU FOOTER */}
        <CountdownFooter />

        {/* Floating Music Button */}
        <MusicPlayer
          visible={hasOpened}
          isPlaying={isPlaying}
          onToggle={toggleMusic}
        />
      </main>
    </div>
  );
}
