import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white rounded-t-[3rem] md:rounded-t-[5rem] -mt-12 relative z-10 border-t border-charcoal/5 shadow-neosoft">
      <div className="container mx-auto max-w-5xl">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          <div className="col-span-1 md:col-span-4 sticky top-24">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg rotate-2 border border-charcoal/10">
              <img 
                src="https://picsum.photos/seed/artist/600/800" 
                alt="Artist Portrait" 
                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="mt-6 text-center md:text-left">
              <h3 className="font-serif text-2xl italic">Elena Vesper</h3>
              <p className="text-sm text-charcoal/60 mt-1">Based in Berlin, Germany</p>
            </div>
          </div>

          <div className="col-span-1 md:col-span-8 md:pl-12">
            <h2 className="font-serif text-4xl md:text-6xl mb-10 leading-tight">
              "I believe design is the <br />
              <span className="bg-mint/50 px-2 rounded-lg italic">softest form</span> of revolution."
            </h2>
            
            <div className="space-y-6 text-lg font-sans text-charcoal/80 leading-relaxed">
              <p>
                My journey began not with a brush, but with code. As I explored the rigid structures of technology, I found myself yearning for the fluidity of organic expression. This tension—between the grid and the chaotic splash of color—defines my work today.
              </p>
              <p>
                Specializing in <strong className="text-charcoal font-semibold decoration-lavender decoration-4 underline underline-offset-4">Abstract Neobrutalism</strong>, I deconstruct traditional interfaces and reassemble them into experiences that feel both raw and incredibly gentle. My work has been featured in <em>Digital Arts Monthly</em>, <em>The Minimalist</em>, and various gallery exhibitions across Europe.
              </p>
              <p>
                When I am not creating, I am observing. The way light hits a brutalist concrete wall at sunset, the accidental composition of a crowded café table, the silence of a winter morning. These are my muses.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-charcoal/50 mb-2">Services</h4>
                <ul className="space-y-1 text-sm md:text-base font-medium">
                  <li>Art Direction</li>
                  <li>Brand Identity</li>
                  <li>Digital Illustration</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-charcoal/50 mb-2">Exhibitions</h4>
                <ul className="space-y-1 text-sm md:text-base font-medium">
                  <li>2023 — Mono, Berlin</li>
                  <li>2022 — Flux, London</li>
                  <li>2021 — Arches, Paris</li>
                </ul>
              </div>
              <div>
                 <h4 className="text-xs uppercase tracking-widest text-charcoal/50 mb-2">Awards</h4>
                <ul className="space-y-1 text-sm md:text-base font-medium">
                  <li>Awwwards SOTD</li>
                  <li>Behance Feature</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};