import React, { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

const HandUnderline: React.FC<{ color?: string }> = ({ color = "#E0D4FC" }) => (
  <svg viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full h-auto z-[-1] opacity-80" preserveAspectRatio="none">
    <path d="M5 15 Q 50 5, 100 12 T 195 10" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
  </svg>
);

export const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-32 px-6 overflow-hidden">
      
      {/* Artistic Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <img
          // src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop"
          src="https://res.cloudinary.com/dhwrnmpds/image/upload/v1763575833/home-1_nnm7tj.jpg"
          alt="Abstract Art Background"
          className="w-full h-[120%] object-cover opacity-100 blur-[1px] transition-transform duration-75 ease-out fit-crop"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        {/* Gradient Overlay to blend into the cream background at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-cream/20 via-cream/60 to-cream"></div>
        
        {/* Noise Texture for Editorial Feel */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col items-center text-center">
          
          <div className="mb-8 inline-flex items-center space-x-2 bg-white/60 backdrop-blur-md border border-charcoal/10 rounded-full px-4 py-1 shadow-neosoft hover:shadow-md transition-shadow cursor-default">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs font-sans uppercase tracking-widest text-charcoal/80">Available for Commissions</span>
          </div>

          <h1 className="font-serif text-4xl md:text-4xl lg:text-8xl leading-snug md:leading-[1.1] mb-10 tracking-tight">
            Art is the <br className="hidden md:block" />
            <span className="relative inline-block mx-2 md:mx-4 z-10">
              silence
              <HandUnderline color="#657fa3ff" />
            </span>
            <br className="hidden md:block" />
            between the notes.
          </h1>

          <p className="font-sans text-lg md:text-xl max-w-2xl text-charcoal/70 leading-relaxed mb-12">
            A digital playground exploring the intersection of structure and emotion. 
            Creating visual symphonies for the modern web.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto justify-center">
            <a 
              href="#gallery" 
              onClick={(e) => scrollToSection(e, 'gallery')}
              className="group relative px-8 py-4 bg-charcoal text-cream rounded-2xl font-medium overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 text-center min-w-[200px]"
            >
              <span className="relative z-10">Explore Portfolio</span>
              <div className="absolute inset-0 bg-lavender transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
              <span className="absolute inset-0 z-10 flex items-center justify-center text-charcoal opacity-0 group-hover:opacity-100 transition-opacity duration-300">Explore Portfolio</span>
            </a>
            
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, 'about')}
              className="px-8 py-4 bg-white/40 border border-charcoal/20 rounded-2xl font-medium hover:bg-transparent hover:border-charcoal transition-all duration-300 text-center backdrop-blur-sm min-w-[200px]"
            >
              Artist Profile
            </a>
          </div>
        </div>
      </div>

      <button 
        onClick={(e) => scrollToSection(e, 'gallery')}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hover:opacity-100 transition-opacity cursor-pointer p-4 z-20"
        aria-label="Scroll to content"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
};