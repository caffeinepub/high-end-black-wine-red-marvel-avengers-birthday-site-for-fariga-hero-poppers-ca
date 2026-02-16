import { useState, useEffect } from 'react';
import { birthdayContent } from '../content/birthdayContent';
import { ConfettiBurst } from './ConfettiBurst';
import { Ribbons } from './Decor/Ribbons';
import { HeroicMotifs } from './Decor/HeroicMotifs';
import { SafeImage } from './SafeImage';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';

export function HeroSection() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    // Auto-trigger confetti on load after a brief delay
    const timer = setTimeout(() => {
      setShowConfetti(true);
      setHasTriggered(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleCelebrate = () => {
    setShowConfetti(true);
    setHasTriggered(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-wine-dark to-black" />
      
      {/* Heroic motifs in background */}
      <HeroicMotifs />
      
      {/* Marvel birthday poppers - positioned at top */}
      <div className="absolute top-0 left-0 right-0 h-64 md:h-80 pointer-events-none z-5">
        <SafeImage
          src={birthdayContent.heroImages.marvelPoppers}
          alt=""
          className="w-full h-full object-cover opacity-70"
        />
      </div>
      
      {/* Ribbons decoration */}
      <Ribbons position="hero" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Main headline - no background holder, just text with readable shadow */}
          <div className="space-y-4">
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-wine-light tracking-tight animate-fade-in hero-headline-glow">
              Happy Birthday
            </h1>
            <h2 className="font-display text-7xl md:text-9xl lg:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-wine-light via-wine-accent to-wine-light animate-shimmer hero-headline-glow">
              {birthdayContent.recipientName}
            </h2>
          </div>

          {/* Captain America birthday wish with image */}
          <div className="relative max-w-5xl mx-auto mt-16">
            <div className="absolute -inset-4 bg-gradient-to-r from-wine-dark/20 via-wine-accent/30 to-wine-dark/20 rounded-3xl blur-2xl" />
            <div className="relative bg-black/90 backdrop-blur-sm border-2 border-wine-accent/60 rounded-3xl overflow-hidden shadow-2xl shadow-wine-accent/30">
              <div className="grid md:grid-cols-2 gap-6 items-center p-8 md:p-10">
                {/* Captain America Image */}
                <div className="flex justify-center">
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    <div className="absolute inset-0 bg-gradient-to-br from-wine-accent/30 to-wine-light/20 rounded-2xl blur-xl" />
                    <SafeImage
                      src={birthdayContent.heroImages.captainAmericaWish}
                      alt="Captain America Birthday Wish"
                      className="relative w-full h-full object-contain rounded-2xl"
                    />
                  </div>
                </div>
                
                {/* Birthday Message */}
                <div className="text-left space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-wine-accent to-wine-light flex items-center justify-center overflow-hidden">
                      <SafeImage 
                        src="/assets/generated/heroic-emblem.dim_512x512.png" 
                        alt="" 
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <span className="font-display text-wine-light text-2xl font-semibold">Captain America's Message</span>
                  </div>
                  <p className="font-script text-xl md:text-2xl text-wine-light/95 leading-relaxed italic">
                    {birthdayContent.captainAmericaGreeting}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          {!hasTriggered && (
            <Button
              onClick={handleCelebrate}
              size="lg"
              className="mt-8 bg-gradient-to-r from-wine-accent to-wine-light hover:from-wine-light hover:to-wine-accent text-black font-display text-lg px-8 py-6 rounded-full shadow-lg shadow-wine-accent/50 transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Celebrate!
            </Button>
          )}
        </div>
      </div>

      {/* Confetti */}
      {showConfetti && <ConfettiBurst />}
    </section>
  );
}
