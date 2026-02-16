import { useState } from 'react';
import { SafeImage } from '../SafeImage';
import { Button } from '../ui/button';
import { CandleFlame } from '../CandleFlame';
import { ConfettiBurst } from '../ConfettiBurst';
import { birthdayContent } from '../../content/birthdayContent';
import { Ribbons } from '../Decor/Ribbons';
import { Sparkles, RotateCcw } from 'lucide-react';

export function CakeSection() {
  const [isLit, setIsLit] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isBlowing, setIsBlowing] = useState(false);

  const handleBlowCandle = () => {
    if (!isLit) return;
    
    setIsBlowing(true);
    setTimeout(() => {
      setIsLit(false);
      setShowCelebration(true);
      setIsBlowing(false);
      
      setTimeout(() => {
        setShowCelebration(false);
      }, 4000);
    }, 1000);
  };

  const handleReset = () => {
    setIsLit(true);
    setShowCelebration(false);
    setIsBlowing(false);
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-wine-dark/30 to-black overflow-hidden">
      {/* Heroic motifs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-40 h-40 opacity-5 animate-pulse-slow">
          <SafeImage
            src="/assets/generated/heroic-emblem.dim_512x512.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute bottom-1/4 left-1/4 w-32 h-32 border-2 border-wine-accent/10 rounded-full animate-spin-slow" />
      </div>

      {/* Ribbons decoration */}
      <Ribbons position="general" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl font-bold text-wine-light mb-4">
            Make a Wish
          </h2>
          <p className="font-script text-2xl md:text-3xl text-wine-accent/80 italic">
            Blow out the candle and let your dreams take flight
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Premium cake presentation */}
            <div className="relative">
              {/* Outer glow for prominence */}
              <div className="absolute -inset-6 bg-gradient-to-r from-wine-accent/30 via-wine-light/40 to-wine-accent/30 rounded-3xl blur-3xl" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-wine-accent/40 border-4 border-wine-accent/50">
                <SafeImage
                  src="/assets/generated/marvel-cake.dim_1200x900.png"
                  alt="Marvel Birthday Cake"
                  className="w-full h-auto"
                  fallbackClassName="w-full aspect-[4/3]"
                />
                
                {/* Candle flame overlay - positioned prominently on top of cake */}
                <div className="absolute top-[18%] left-1/2 -translate-x-1/2 z-20">
                  <CandleFlame isLit={isLit} isBlowing={isBlowing} />
                </div>

                {/* Enhanced glow effect when lit */}
                {isLit && (
                  <>
                    <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-40 h-40 bg-wine-accent/40 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-24 h-24 bg-yellow-400/30 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
                  </>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex justify-center gap-4 mt-10">
              {isLit ? (
                <Button
                  onClick={handleBlowCandle}
                  disabled={isBlowing}
                  size="lg"
                  className="bg-gradient-to-r from-wine-accent to-wine-light hover:from-wine-light hover:to-wine-accent text-black font-display text-lg px-10 py-7 rounded-full shadow-xl shadow-wine-accent/50 transition-all duration-300 hover:scale-105"
                >
                  <Sparkles className="mr-2 h-6 w-6" />
                  {isBlowing ? 'Blowing...' : 'Blow Out the Candle'}
                </Button>
              ) : (
                <Button
                  onClick={handleReset}
                  size="lg"
                  variant="outline"
                  className="border-2 border-wine-accent/60 text-wine-light hover:bg-wine-accent/20 hover:border-wine-accent font-display text-lg px-10 py-7 rounded-full shadow-lg"
                >
                  <RotateCcw className="mr-2 h-6 w-6" />
                  Light Candle Again
                </Button>
              )}
            </div>

            {!isLit && !showCelebration && (
              <p className="text-center mt-8 font-script text-3xl text-wine-accent italic animate-fade-in">
                Happy Birthday, {birthdayContent.recipientName}! May all your wishes come true!
              </p>
            )}
          </div>
        </div>
      </div>

      {showCelebration && <ConfettiBurst />}
    </section>
  );
}
