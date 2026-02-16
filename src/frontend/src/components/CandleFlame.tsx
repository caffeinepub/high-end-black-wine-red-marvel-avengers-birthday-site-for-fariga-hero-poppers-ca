interface CandleFlameProps {
  isLit: boolean;
  isBlowing: boolean;
}

export function CandleFlame({ isLit, isBlowing }: CandleFlameProps) {
  if (!isLit) return null;

  return (
    <div className="relative w-16 h-24 flex items-end justify-center">
      {/* Flame */}
      <div
        className={`relative transition-all duration-1000 ${
          isBlowing ? 'scale-x-150 opacity-50' : 'scale-100 opacity-100'
        }`}
      >
        {/* Outer flame */}
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-16 bg-gradient-to-t from-wine-accent via-orange-400 to-yellow-300 rounded-full blur-sm ${
            isBlowing ? 'animate-flicker-fast' : 'animate-flicker'
          }`}
        />
        
        {/* Inner flame */}
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-12 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full ${
            isBlowing ? 'animate-flicker-fast' : 'animate-flicker'
          }`}
        />
        
        {/* Core */}
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-8 bg-gradient-to-t from-yellow-300 to-white rounded-full ${
            isBlowing ? 'animate-flicker-fast' : 'animate-flicker'
          }`}
        />
      </div>
    </div>
  );
}
