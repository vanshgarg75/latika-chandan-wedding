import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ isPlaying, onToggle, visible }) {
  if (!visible) return null;

  return (
    <button
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#c6a15b]/60 bg-[#fbf9f4]/90 text-[#4c6449] shadow-lg backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5 animate-pulse text-[#4c6449]" />
      ) : (
        <VolumeX className="h-5 w-5 text-[#7a9975]" />
      )}
    </button>
  );
}