import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname)
    : 'fariga-birthday';

  return (
    <footer className="relative bg-black border-t border-wine-accent/20 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4">
          <p className="text-wine-light/60 text-sm">
            © {currentYear} • A celebration of friendship and joy
          </p>
          <p className="text-wine-light/60 text-sm flex items-center justify-center gap-2">
            Built with <Heart className="w-4 h-4 text-wine-accent fill-wine-accent inline animate-pulse" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-wine-accent hover:text-wine-light transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
