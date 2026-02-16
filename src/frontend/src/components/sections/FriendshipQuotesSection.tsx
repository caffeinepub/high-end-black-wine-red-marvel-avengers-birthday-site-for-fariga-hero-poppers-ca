import { birthdayContent } from '../../content/birthdayContent';
import { QuotePaperCard } from '../QuotePaperCard';
import { Ribbons } from '../Decor/Ribbons';

export function FriendshipQuotesSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-wine-dark/10 to-black">
      {/* Decorative star accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-wine-accent/10 animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              fontSize: `${Math.random() * 16 + 12}px`,
            }}
          >
            ★
          </div>
        ))}
      </div>

      {/* Ribbons decoration */}
      <Ribbons position="general" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl font-bold text-wine-light mb-4">
            Words of Friendship
          </h2>
          <p className="font-script text-2xl md:text-3xl text-wine-accent/80 italic">
            Timeless wisdom on the bonds we share
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {birthdayContent.friendshipQuotes.map((quote, index) => (
            <QuotePaperCard key={index} quote={quote} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
