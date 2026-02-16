import { SafeImage } from './SafeImage';

interface QuotePaperCardProps {
  quote: string;
  index: number;
}

export function QuotePaperCard({ quote, index }: QuotePaperCardProps) {
  const paperTexture = index % 2 === 0 
    ? '/assets/generated/paper-texture-1.dim_1200x800.png'
    : '/assets/generated/paper-texture-2.dim_1200x800.png';

  return (
    <div 
      className="relative group animate-fade-in"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-wine-accent/20 to-wine-light/20 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />
      
      <div className="relative h-full">
        {/* Paper background */}
        <div className="absolute inset-0 rounded-xl overflow-hidden shadow-lg">
          <SafeImage
            src={paperTexture}
            alt=""
            className="w-full h-full object-cover opacity-90"
          />
          {/* Overlay for better text contrast */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50/95 via-amber-100/90 to-amber-50/95" />
        </div>

        {/* Quote content */}
        <div className="relative p-8 h-full flex flex-col justify-center min-h-[300px]">
          <div className="text-7xl text-wine-dark/30 font-script leading-none mb-2">"</div>
          <p className="font-script text-xl md:text-2xl text-gray-800 leading-relaxed italic px-2">
            {quote}
          </p>
          <div className="text-7xl text-wine-dark/30 font-script leading-none text-right mt-2">"</div>
        </div>

        {/* Decorative corner stars */}
        <div className="absolute top-3 right-3 text-wine-accent/40 text-base">★</div>
        <div className="absolute bottom-3 left-3 text-wine-accent/40 text-base">★</div>
      </div>
    </div>
  );
}
