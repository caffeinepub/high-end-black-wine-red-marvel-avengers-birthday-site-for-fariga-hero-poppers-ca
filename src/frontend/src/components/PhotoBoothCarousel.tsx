import { useState } from 'react';
import { birthdayContent } from '../content/birthdayContent';
import { SafeImage } from './SafeImage';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function PhotoBoothCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = birthdayContent.carouselImages;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="relative">
        {/* Main carousel container with premium framing */}
        <div className="relative">
          {/* Outer glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-wine-accent/20 via-wine-light/30 to-wine-accent/20 rounded-3xl blur-2xl" />
          
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-2xl shadow-wine-accent/30 border-4 border-wine-accent/40">
            {/* Photo */}
            <SafeImage
              src={images[currentIndex]}
              alt={`Memory ${currentIndex + 1}`}
              className="w-full h-full object-cover"
              fallbackClassName="w-full h-full"
            />
            
            {/* Photobooth frame overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <SafeImage
                src="/assets/generated/photobooth-frame.dim_1200x800.png"
                alt=""
                className="w-full h-full object-cover mix-blend-multiply opacity-50"
              />
            </div>

            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
          </div>
        </div>

        {/* Navigation buttons */}
        <Button
          onClick={goToPrevious}
          variant="outline"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/90 border-wine-accent/60 hover:bg-wine-accent/30 hover:border-wine-accent text-wine-light rounded-full w-14 h-14 shadow-xl shadow-wine-accent/30 transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft className="h-7 w-7" />
        </Button>

        <Button
          onClick={goToNext}
          variant="outline"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/90 border-wine-accent/60 hover:bg-wine-accent/30 hover:border-wine-accent text-wine-light rounded-full w-14 h-14 shadow-xl shadow-wine-accent/30 transition-all duration-300 hover:scale-110"
        >
          <ChevronRight className="h-7 w-7" />
        </Button>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-wine-accent w-10 shadow-lg shadow-wine-accent/50'
                  : 'bg-wine-accent/30 w-3 hover:bg-wine-accent/50'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
