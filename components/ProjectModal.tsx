import React, { useState, useEffect } from 'react';
import { X, Ruler, Palette, Calendar, Layers } from 'lucide-react';
import type { ArtPiece } from './Gallery';

interface ProjectModalProps {
  work: ArtPiece;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ work, onClose }) => {
  const [modalImageLoaded, setModalImageLoaded] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-md transition-opacity animate-[fadeIn_0.3s_ease-out]" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="bg-cream w-full h-full max-w-7xl rounded-3xl shadow-2xl overflow-hidden relative flex flex-col md:flex-row animate-[slideUp_0.4s_ease-out]">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 z-20 bg-white/80 backdrop-blur p-3 rounded-full border border-charcoal/10 hover:bg-charcoal hover:text-white transition-all duration-300 group"
        >
          <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* Left: Image */}
        <div className="w-full md:w-1/2 h-[40vh] md:h-full bg-gray-100 relative overflow-hidden">
           <img 
            src={work.image} 
            alt={work.title} 
            onLoad={() => setModalImageLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-700 ${modalImageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/50 to-transparent md:hidden">
            <h2 className="text-white font-serif text-3xl">{work.title}</h2>
          </div>
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 h-full overflow-y-auto p-8 md:p-16 lg:p-24 bg-cream relative">
          <div className="max-w-lg">
            {/* Header */}
            <div className="mb-12 hidden md:block">
              <h2 className="font-serif text-5xl lg:text-6xl mb-4 leading-tight">{work.title}</h2>
              <div className="flex items-center gap-4 text-sm uppercase tracking-widest text-charcoal/60">
                <span className="px-3 py-1 border border-charcoal/20 rounded-full">{work.category}</span>
                <span>{work.year}</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-12">
              <h3 className="font-serif text-2xl italic mb-6 flex items-center gap-2">
                The Concept
                <span className={`block w-12 h-[1px] ${work.color.replace('bg-', 'bg-opacity-50 bg-')}`}></span>
              </h3>
              <p className="text-lg font-sans leading-relaxed text-charcoal/80">
                {work.description}
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-t border-charcoal/10 border-b mb-12">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-charcoal/50 text-xs uppercase tracking-widest mb-1">
                  <Ruler size={14} /> Dimensions
                </div>
                <p className="font-medium">{work.dimensions}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-charcoal/50 text-xs uppercase tracking-widest mb-1">
                  <Palette size={14} /> Medium
                </div>
                <p className="font-medium">{work.medium}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-charcoal/50 text-xs uppercase tracking-widest mb-1">
                  <Layers size={14} /> Technique
                </div>
                <p className="font-medium">{work.technique}</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-charcoal/50 text-xs uppercase tracking-widest mb-1">
                  <Calendar size={14} /> Date
                </div>
                <p className="font-medium">{work.year}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4">
              <a 
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-charcoal text-cream py-4 rounded-xl font-medium hover:bg-lavender hover:text-charcoal transition-all duration-300 shadow-neosoft hover:shadow-none hover:translate-y-[2px]"
              >
                Inquire About This Piece
              </a>
              <p className="text-center text-xs text-charcoal/40 mt-2">
                Authenticated via blockchain. Ships worldwide in custom crate.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
