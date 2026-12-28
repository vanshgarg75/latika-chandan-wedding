import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin } from 'lucide-react';
import OrnateArchCard from './OrnateArchCard';
import { weddingData } from '../data/weddingData';
import CelebrationAmbience from './CelebrationAmbience';

gsap.registerPlugin(ScrollTrigger);

const fallbackSymbols = {
  bhat: '🪔',
  sangeet: '💍',
  wedding: '🪷',
};

function CeremonyCard({ ceremony }) {
  const cardRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // 1. Watercolor icon gently blooms into view
      tl.from('.ceremony-icon', {
        scale: 0.65,
        opacity: 0,
        y: 18,
        duration: 0.75,
        ease: 'back.out(1.6)',
      })
        // 2. Script title reveals letter-by-letter
        .from(
          '.title-char',
          {
            opacity: 0,
            y: 12,
            duration: 0.4,
            stagger: 0.032,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        // 3. Date, venue & map pill glide in
        .from(
          '.ceremony-detail',
          {
            opacity: 0,
            y: 14,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '-=0.2'
        );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <article ref={cardRef}>
      <OrnateArchCard>
        {/* Floating Watercolor Icon (no heavy circle frame) */}
        <div className="ceremony-icon mx-auto flex h-28 w-28 items-center justify-center">
          {!imgError ? (
            <img
              src={ceremony.icon}
              alt={ceremony.title}
              onError={() => setImgError(true)}
              className="h-28 w-28 object-contain drop-shadow-[0_8px_14px_rgba(110,85,70,0.16)]"
            />
          ) : (
            <span className="text-5xl" role="img" aria-label={ceremony.title}>
              {fallbackSymbols[ceremony.id] || '✨'}
            </span>
          )}
        </div>

        {/* Refined Script Title (letter-by-letter animation, never splits a word) */}
        <h3 className="mt-2 flex flex-wrap justify-center gap-x-2.5 font-script text-[36px] leading-snug text-[#4f433d]">
          {ceremony.title.split(' ').map((word, wordIdx) => (
            <span key={wordIdx} className="inline-block whitespace-nowrap">
              {word.split('').map((char, charIdx) => (
                <span key={charIdx} className="title-char inline-block">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h3>

        {/* Delicate dot divider */}
        <div className="ceremony-detail mx-auto my-3 flex items-center justify-center gap-2">
          <span className="h-[1px] w-10 bg-[#d9b7ac]/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#c6a15b]/70" />
          <span className="h-[1px] w-10 bg-[#d9b7ac]/70" />
        </div>

        {/* Date, Time & Venue */}
        <div className="space-y-2 text-[#5e5048]">
          <p className="ceremony-detail flex items-center justify-center gap-1.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase">
            <Calendar className="h-3.5 w-3.5 text-[#c6a15b]" />
            <span>{ceremony.date}</span>
          </p>

          <p className="ceremony-detail flex items-center justify-center gap-1.5 font-sans text-[11px] tracking-[0.16em] text-[#8c7a6e] uppercase">
            <Clock className="h-3.5 w-3.5 text-[#c6a15b]" />
            <span>{ceremony.time}</span>
          </p>

          <p className="ceremony-detail pt-1 font-serif text-xl font-medium italic text-[#4f433d]">
            {ceremony.venue}
          </p>
        </div>

        {/* Soft Champagne Translucent "VIEW ON MAP" Pill (like the reel) */}
        <div className="ceremony-detail mt-5 mb-2">
          <a
            href={ceremony.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#d4b0a5]/70 bg-[#f4ece3]/90 px-6 py-2 font-sans text-[10px] font-medium tracking-[0.22em] text-[#5e5048] uppercase shadow-xs transition-all duration-200 hover:bg-[#ecdcd0] active:scale-95"
          >
            <MapPin className="h-3.5 w-3.5 text-[#b68c80]" />
            View on Map
          </a>
        </div>
      </OrnateArchCard>
    </article>
  );
}

export default function CeremoniesSection() {
  return (
    <section className="relative overflow-hidden px-4 py-14">
      {/* Fluttering Butterflies & Falling Petals/Leaves */}
      <CelebrationAmbience />

      <div className="relative z-10 mb-10 text-center">
        <p className="font-sans text-[10px] font-semibold tracking-[0.28em] text-[#b68c80] uppercase">
          Wedding Itinerary
        </p>
        <h2 className="mt-1 font-script text-5xl text-[#4f433d]">
          The Celebrations
        </h2>
      </div>

      <div className="relative z-10 space-y-12">
        {weddingData.ceremonies.map((ceremony) => (
          <CeremonyCard key={ceremony.id} ceremony={ceremony} />
        ))}
      </div>
    </section>
  );
}