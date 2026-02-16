import { SafeImage } from '../SafeImage';

export function HeroicMotifs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large emblem in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] opacity-[0.04]">
        <SafeImage
          src="/assets/generated/heroic-emblem.dim_512x512.png"
          alt=""
          className="w-full h-full object-contain animate-pulse-slow"
        />
      </div>

      {/* Star field */}
      {Array.from({ length: 60 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-wine-light/30 rounded-full animate-twinkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Geometric shield shapes */}
      <div className="absolute top-20 right-20 w-40 h-40 border-2 border-wine-accent/10 rounded-full animate-spin-slow" />
      <div className="absolute bottom-40 left-40 w-32 h-32 border-2 border-wine-accent/10 rotate-45 animate-pulse-slow" />
      <div className="absolute top-1/3 left-1/4 w-24 h-24 border border-wine-accent/8 rounded-lg rotate-12 animate-pulse-slow" style={{ animationDelay: '1s' }} />
    </div>
  );
}
