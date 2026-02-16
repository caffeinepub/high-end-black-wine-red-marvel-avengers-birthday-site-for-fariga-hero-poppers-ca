import { birthdayContent } from '../../content/birthdayContent';
import { Ribbons } from '../Decor/Ribbons';
import { Heart } from 'lucide-react';

export function PoetrySection() {
  const { poem } = birthdayContent;

  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-wine-dark/20 to-black">
      <Ribbons position="poetry" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-5">
          <img
            src="/assets/generated/heroic-emblem.dim_512x512.png"
            alt=""
            className="w-full h-full object-contain animate-pulse-slow"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Title */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-wine-accent" />
              <Heart className="w-10 h-10 text-wine-accent fill-wine-accent animate-pulse" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-wine-accent" />
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-bold text-wine-light mb-3">
              {poem.title}
            </h2>
            <p className="font-script text-2xl md:text-3xl text-wine-accent/80 italic">
              A tribute to an extraordinary soul
            </p>
          </div>

          {/* Poem content */}
          <div className="relative">
            {/* Paper-like background with enhanced styling */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/10 via-amber-100/5 to-amber-50/10 rounded-3xl backdrop-blur-sm" />
            <div className="absolute inset-0 border-2 border-wine-accent/40 rounded-3xl shadow-2xl shadow-wine-accent/20" />
            
            <div className="relative p-12 md:p-20">
              <div className="space-y-6">
                {poem.verses.map((line, index) => (
                  <p
                    key={index}
                    className={`font-script text-2xl md:text-3xl text-wine-light/95 leading-relaxed ${
                      line === '' ? 'h-6' : 'animate-fade-in'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Decorative flourish */}
              <div className="flex justify-center mt-16">
                <div className="flex items-center gap-3">
                  <div className="h-px w-16 bg-gradient-to-r from-transparent to-wine-accent" />
                  <div className="text-wine-accent text-3xl">❦</div>
                  <div className="h-px w-16 bg-gradient-to-l from-transparent to-wine-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
