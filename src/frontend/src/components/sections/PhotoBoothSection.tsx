import { PhotoBoothCarousel } from '../PhotoBoothCarousel';
import { SafeImage } from '../SafeImage';
import { Ribbons } from '../Decor/Ribbons';

export function PhotoBoothSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-wine-dark/20 to-black">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-10 w-32 h-32 opacity-5">
          <SafeImage
            src="/assets/generated/heroic-emblem.dim_512x512.png"
            alt=""
            className="w-full h-full object-contain animate-pulse-slow"
          />
        </div>
        <div className="absolute bottom-1/4 right-10 w-24 h-24 opacity-5">
          <SafeImage
            src="/assets/generated/heroic-emblem.dim_512x512.png"
            alt=""
            className="w-full h-full object-contain animate-pulse-slow"
          />
        </div>
      </div>

      {/* Ribbons decoration */}
      <Ribbons position="general" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl font-bold text-wine-light mb-4">
            Memories Together
          </h2>
          <p className="font-script text-2xl md:text-3xl text-wine-accent/80 italic">
            Captured moments of friendship and joy
          </p>
        </div>

        <PhotoBoothCarousel />
      </div>
    </section>
  );
}
