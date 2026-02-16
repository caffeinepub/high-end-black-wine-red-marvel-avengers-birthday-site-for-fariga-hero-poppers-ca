import { AppErrorBoundary } from './components/AppErrorBoundary';
import { HeroSection } from './components/HeroSection';
import { PhotoBoothSection } from './components/sections/PhotoBoothSection';
import { FriendshipQuotesSection } from './components/sections/FriendshipQuotesSection';
import { CakeSection } from './components/sections/CakeSection';
import { PoetrySection } from './components/sections/PoetrySection';
import { Footer } from './components/Footer';
import { SectionSeparator } from './components/Decor/SectionSeparator';

function App() {
  return (
    <AppErrorBoundary>
      <div className="min-h-screen bg-black text-foreground overflow-x-hidden">
        <HeroSection />
        <SectionSeparator />
        <PhotoBoothSection />
        <SectionSeparator />
        <FriendshipQuotesSection />
        <SectionSeparator />
        <CakeSection />
        <SectionSeparator />
        <PoetrySection />
        <Footer />
      </div>
    </AppErrorBoundary>
  );
}

export default App;
