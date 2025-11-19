import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream py-12 px-6 rounded-t-3xl md:rounded-t-[3rem]">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <a href="#" className="font-serif text-3xl font-bold">Lumière.</a>
          <p className="text-white/40 text-sm mt-2">Designed with ♥ in the void.</p>
        </div>

        <div className="flex gap-8 text-sm font-medium tracking-wider uppercase text-white/70">
          <a href="#gallery" className="hover:text-lavender transition-colors">Work</a>
          <a href="#about" className="hover:text-lavender transition-colors">About</a>
          <a href="#contact" className="hover:text-lavender transition-colors">Contact</a>
        </div>
      </div>
      
      <div className="container mx-auto max-w-6xl mt-12 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-white/30">
        <p>&copy; {currentYear} Elena Vesper. All rights reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
};