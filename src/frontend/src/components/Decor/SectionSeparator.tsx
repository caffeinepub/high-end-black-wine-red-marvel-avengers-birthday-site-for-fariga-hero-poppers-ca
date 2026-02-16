export function SectionSeparator() {
  return (
    <div className="relative w-full h-24 overflow-hidden">
      {/* Gradient separator line */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-wine-accent/50 to-transparent" />
      
      {/* Center ornament */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-wine-accent/60 animate-pulse" />
          <div className="text-wine-accent/70 text-2xl">❦</div>
          <div className="w-2 h-2 rounded-full bg-wine-accent/60 animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-16 bg-wine-accent/10 blur-2xl" />
    </div>
  );
}
