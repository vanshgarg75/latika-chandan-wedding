import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OrnateArchCard from './OrnateArchCard';
import { weddingData } from '../data/weddingData';

gsap.registerPlugin(ScrollTrigger);

export default function InvitationArch() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.arch-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Gentle breeze sway on the hanging floral chandeliers
      gsap.to('.chandelier-sway', {
        rotation: 2.5,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative -mt-6 px-4 pt-24 pb-12 text-center"
    >
      {/* Hanging Floral Chandeliers bridging the courtyard into the arch */}
      <img
        src="/images/hanging-floral.png"
        alt=""
        aria-hidden="true"
        className="chandelier-sway pointer-events-none absolute top-[-18px] left-2 z-10 w-24 origin-top opacity-95 drop-shadow-sm"
      />
      <img
        src="/images/hanging-floral.png"
        alt=""
        aria-hidden="true"
        className="chandelier-sway pointer-events-none absolute top-[-30px] right-16 z-10 w-16 origin-top opacity-85 drop-shadow-sm"
      />
      <img
        src="/images/hanging-floral.png"
        alt=""
        aria-hidden="true"
        className="chandelier-sway pointer-events-none absolute top-[-8px] right-1 z-10 w-24 origin-top opacity-95 drop-shadow-sm"
      />

      {/* Pointed Top & Bottom Ornate Mughal Arch Card */}
      <OrnateArchCard pointedBottom>
        {/* Top Hindi Invocations */}
        <div className="arch-reveal space-y-0.5 font-hindi text-[11px] font-semibold tracking-wide text-[#7b6c63]">
          {weddingData.invocations.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* Blessing Line */}
        <p className="arch-reveal mt-3 font-hindi text-xs font-medium tracking-wide text-[#8c7a6e]">
          {weddingData.blessingLine}
        </p>

        {/* Formal Request */}
        <p className="arch-reveal mt-4 font-serif text-sm italic leading-relaxed text-[#7b6c63]">
          We request the honour of your gracious presence at the wedding
          celebrations of
        </p>

        {/* Bride & Parents */}
        <h2 className="arch-reveal mt-5 font-script text-5xl text-[#4f433d]">
          {weddingData.couple.bride}
        </h2>
        <p className="arch-reveal mt-1 font-serif text-xs tracking-wide text-[#7b6c63]">
          D/O {weddingData.parents.brideParents}
        </p>

        <p className="arch-reveal my-2 font-serif text-2xl italic text-[#c6a15b]">
          &amp;
        </p>

        {/* Groom & Parents */}
        <h2 className="arch-reveal font-script text-5xl text-[#4f433d]">
          {weddingData.couple.groom}
        </h2>
        <p className="arch-reveal mt-1 font-serif text-xs tracking-wide text-[#7b6c63]">
          S/O {weddingData.parents.groomParents}
        </p>

        {/* Delicate Floral Center Divider (like in the reel) */}
        <div className="arch-reveal my-6 flex items-center justify-center gap-2">
          <span className="h-[1px] flex-1 bg-[#d9b7ac]/70" />
          <img
            src="/images/rose-crest.png"
            alt=""
            aria-hidden="true"
            className="w-16 opacity-90"
          />
          <span className="h-[1px] flex-1 bg-[#d9b7ac]/70" />
        </div>

        {/* Wedding Date & Venue */}
        <p className="arch-reveal font-serif text-lg font-medium text-[#4f433d]">
          {weddingData.displayDate.weekday}, {weddingData.displayDate.day}{' '}
          {weddingData.displayDate.month} {weddingData.displayDate.year}
        </p>
        <p className="arch-reveal mt-1 font-sans text-[10px] tracking-[0.22em] text-[#9b8579] uppercase">
          4:00 PM Onwards
        </p>
        <p className="arch-reveal mt-2 font-serif text-base italic text-[#6e5f57]">
          Heavens Wood Resort
        </p>
      </OrnateArchCard>
    </section>
  );
}