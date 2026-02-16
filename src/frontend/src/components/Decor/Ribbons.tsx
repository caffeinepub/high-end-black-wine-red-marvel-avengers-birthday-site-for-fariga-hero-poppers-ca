import { SafeImage } from '../SafeImage';

interface RibbonsProps {
  position: 'hero' | 'poetry' | 'general';
}

export function Ribbons({ position }: RibbonsProps) {
  if (position === 'hero') {
    return (
      <>
        {/* Top left ribbon */}
        <div className="absolute top-0 left-0 w-96 h-32 opacity-35 pointer-events-none z-5">
          <SafeImage
            src="/assets/generated/ribbon-long-wine.dim_1600x400.png"
            alt=""
            className="w-full h-full object-cover transform -rotate-12"
          />
        </div>
        
        {/* Top right bow */}
        <div className="absolute top-10 right-10 w-28 h-28 opacity-45 pointer-events-none animate-float z-5">
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-lg"
          />
        </div>

        {/* Bottom left bow */}
        <div className="absolute bottom-20 left-10 w-24 h-24 opacity-40 pointer-events-none animate-float z-5" style={{ animationDelay: '1s' }}>
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-lg"
          />
        </div>

        {/* Bottom right ribbon */}
        <div className="absolute bottom-0 right-0 w-96 h-32 opacity-35 pointer-events-none z-5">
          <SafeImage
            src="/assets/generated/ribbon-long-wine.dim_1600x400.png"
            alt=""
            className="w-full h-full object-cover transform rotate-12 scale-x-[-1]"
          />
        </div>
      </>
    );
  }

  if (position === 'poetry') {
    return (
      <>
        {/* Corner bows */}
        <div className="absolute top-0 left-0 w-20 h-20 opacity-35 pointer-events-none">
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>
        <div className="absolute top-0 right-0 w-20 h-20 opacity-35 pointer-events-none">
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>
        <div className="absolute bottom-0 left-0 w-20 h-20 opacity-35 pointer-events-none">
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-20 h-20 opacity-35 pointer-events-none">
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>
      </>
    );
  }

  if (position === 'general') {
    return (
      <>
        {/* Side ribbons for general sections */}
        <div className="absolute top-1/4 right-0 w-72 h-24 opacity-25 pointer-events-none">
          <SafeImage
            src="/assets/generated/ribbon-long-wine.dim_1600x400.png"
            alt=""
            className="w-full h-full object-cover transform rotate-6"
          />
        </div>
        <div className="absolute bottom-1/4 left-0 w-72 h-24 opacity-25 pointer-events-none">
          <SafeImage
            src="/assets/generated/ribbon-long-wine.dim_1600x400.png"
            alt=""
            className="w-full h-full object-cover transform -rotate-6"
          />
        </div>
        
        {/* Floating bows */}
        <div className="absolute top-1/3 left-10 w-16 h-16 opacity-30 pointer-events-none animate-float">
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>
        <div className="absolute bottom-1/3 right-10 w-16 h-16 opacity-30 pointer-events-none animate-float" style={{ animationDelay: '1.5s' }}>
          <SafeImage
            src="/assets/generated/bow-wine.dim_256x256.png"
            alt=""
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>
      </>
    );
  }

  return null;
}
