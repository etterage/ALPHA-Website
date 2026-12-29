import { useState, useEffect } from 'react';

// Using placeholder images that match the architectural/forest vibe
const slides = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1600607687920-4e2a09c15468?auto=format&fit=crop&q=80'
];

const Temp = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance the background slider every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900 font-sans selection:bg-[#D4E157] selection:text-black">
      
      {/* --- BACKGROUND SLIDER --- */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-all duration-[1500ms] ease-out ${
            index === currentSlide 
              ? 'opacity-100 scale-100 z-10' 
              : 'opacity-0 scale-110 z-0'
          }`}
          style={{ backgroundImage: `url(${slide})` }}
        >
          {/* Dark gradient overlay to make text readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
      ))}

      {/* --- MAIN CONTENT --- */}
      <div className="relative z-20 w-full h-full flex items-center px-8 md:px-24">
        
        {/* The Animated "Door" Box */}
        <div className="relative w-full max-w-[420px] h-[550px] flex flex-col justify-center p-10 md:p-12">
          
          {/* SVG Drawing Animation */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-lg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              // This path explicitly draws: Top -> Right -> Bottom -> Left
              d="M 0 0 L 100 0 L 100 100 L 0 100 Z"
              fill="none"
              stroke="#D4E157" // The neon yellow/green from the design
              strokeWidth="2"
              vectorEffect="non-scaling-stroke" // Keeps the stroke 2px regardless of screen size
              pathLength="1"
              className="draw-path"
            />
          </svg>

          {/* Text Content (Fades in AFTER the box is drawn) */}
          <div className="opacity-0 animate-[fadeIn_1s_ease-in_forwards_2s] flex flex-col h-full justify-center">
            <h4 className="text-xs font-bold tracking-[0.2em] text-white/90 uppercase mb-6">
              Smart Residential
            </h4>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-12">
              your key to smarter access
            </h1>
            
            {/* Bottom Link */}
            <div className="mt-auto flex items-center gap-3 text-white font-medium cursor-pointer group">
              <span className="text-sm tracking-wide">See project</span>
              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* --- SLIDER INDICATORS --- */}
      <div className="absolute bottom-12 right-12 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 transition-all duration-500 ease-in-out ${
              index === currentSlide 
                ? 'w-12 bg-[#D4E157]' 
                : 'w-8 bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Temp;