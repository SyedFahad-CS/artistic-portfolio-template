import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { works, GalleryCard, ArtPiece } from './Gallery';
import { ProjectModal } from './ProjectModal';

interface ArchiveProps {
  onBack: () => void;
}

type FilterType = 'All' | 'Digital' | 'Physical';

export const Archive: React.FC<ArchiveProps> = ({ onBack }) => {
  const [selectedPiece, setSelectedPiece] = useState<ArtPiece | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  
  // Simulate a larger archive by tripling the existing works
  const allWorks = [...works, ...works, ...works].map((work, index) => ({
    ...work,
    id: index + 100 // ensure unique keys
  }));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredWorks = allWorks.filter(work => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Digital') return work.category.includes('Digital');
    if (activeFilter === 'Physical') return !work.category.includes('Digital');
    return true;
  });

  return (
    <section className="min-h-screen bg-cream pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Subtle Background for Archive Header */}
      <div className="absolute top-0 left-0 w-full h-[60vh] z-0 opacity-20 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cream"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* Header with Back Button */}
        <div className="mb-16">
          <button 
            onClick={onBack}
            className="group flex items-center gap-2 text-charcoal/60 hover:text-charcoal transition-colors mb-8 font-medium uppercase tracking-widest text-xs bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-charcoal/5 inline-flex"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          
          <div className="flex flex-col md:flex-row justify-between items-end border-b border-charcoal/10 pb-8">
            <div>
              <h1 className="font-serif text-5xl md:text-7xl mb-2">The Archive</h1>
              <p className="text-charcoal/60 text-lg">Complete collection of works (2020 — 2024)</p>
            </div>
            <div className="mt-6 md:mt-0 flex gap-2 text-sm">
              {['All', 'Digital', 'Physical'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter as FilterType)}
                  className={`px-4 py-1.5 rounded-full border transition-all duration-300 ${
                    activeFilter === filter
                      ? 'bg-charcoal text-cream border-charcoal shadow-lg'
                      : 'bg-white/30 border-charcoal/10 text-charcoal/50 hover:border-charcoal/40 hover:text-charcoal hover:bg-white/60'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-8 md:gap-y-16 min-h-[50vh]">
          {filteredWorks.length > 0 ? (
            filteredWorks.map((work) => (
              <GalleryCard 
                key={work.id} 
                work={work} 
                index={0} // Pass 0 to avoid the staggered layout effect in archive view
                onClick={setSelectedPiece} 
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-charcoal/40 italic font-serif text-xl">
              No works found in this category.
            </div>
          )}
        </div>

        {/* Footer for Archive */}
        <div className="mt-24 pt-12 border-t border-charcoal/10 text-center text-charcoal/40 text-sm">
          <p>End of Archive</p>
        </div>
      </div>

      {/* Detailed View Modal */}
      {selectedPiece && (
        <ProjectModal work={selectedPiece} onClose={() => setSelectedPiece(null)} />
      )}
    </section>
  );
};