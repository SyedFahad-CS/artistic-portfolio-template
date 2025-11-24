import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectModal } from './ProjectModal';

export interface ArtPiece {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  color: string; // accent color for badges
  description: string;
  dimensions: string;
  medium: string;
  technique: string;
}

export const works: ArtPiece[] = [
  {
    id: 1,
    title: "Into the Storm",
    category: "Photography — Action / Adventure",
    year: "2024",
    image: "https://res.cloudinary.com/dhwrnmpds/image/upload/v1763575833/home-2_rxmuht.jpg",
    color: "bg-lavender",
    dimensions: "4000 x 5000 px",
    medium: "Canon EOS R5 Digital Capture",
    technique: "Algorithmic noise layering",
    description: "A digital exploration of chaos and order, 'Into the Storm' captures the raw energy of a tempest through generative art techniques. Using algorithmic noise layering and dynamic color mapping, this piece evokes the tumultuous beauty of nature's most violent phenomena, inviting viewers to find serenity within the storm."
  },
  {
    id: 2,
    title: "Silence in Motion",
    category: "Photography",
    year: "2023",
    image: "https://res.cloudinary.com/dhwrnmpds/image/upload/v1763575832/home-3_nmpleq.jpg",
    color: "bg-mint",
    dimensions: "24 x 36 in",
    medium: "Archival Pigment Print",
    technique: "Long exposure",
    description: "Capturing the stillness within the chaos of the traditional commute. This series was shot during rush hour in Srinagar, yet it isolates individual moments of calm using extreme long-exposure techniques that blur the masses into a river of ghosts, leaving only the stationary subject in sharp focus."
  },
  {
    id: 3,
    title: "Chromatic Fade",
    category: "Mixed Media",
    year: "2024",
    image: "https://picsum.photos/seed/art3/800/1000",
    color: "bg-softpink",
    dimensions: "120 x 120 cm",
    medium: "Acrylic & Digital Overlay",
    technique: "Layered projection mapping",
    description: "A study in color theory, pushing the boundaries of perception. 'Chromatic Fade' is a physical painting that serves as a canvas for a digital projection map. The physical texture holds the light, creating a tactile depth that screens cannot replicate on their own."
  },
  {
    id: 4,
    title: "Urban Solitude",
    category: "Oil on Canvas",
    year: "2022",
    image: "https://picsum.photos/seed/art5/800/1000",
    color: "bg-skye",
    dimensions: "100 x 150 cm",
    medium: "Oil on Linen",
    technique: "Wet-on-wet",
    description: "The isolation of the individual within the collective structure of the city. Using a limited palette of slate greys and electric blues, this piece reflects the feeling of being alone in a crowded room—a common sentiment in the hyper-connected yet disconnected digital age."
  }
];

// Sub-component for handling individual card state and lazy loading
export const GalleryCard: React.FC<{ work: ArtPiece; index: number; onClick: (work: ArtPiece) => void }> = ({ work, index, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      onClick={() => onClick(work)}
      className={`group relative cursor-pointer flex flex-col ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-charcoal/5 shadow-neosoft transition-all duration-500 group-hover:shadow-neobold group-hover:-translate-y-1 bg-white">
        {/* Image Wrapper with Skeleton/Placeholder Background */}
        <div className="aspect-[4/5] w-full overflow-hidden bg-gray-100 relative">
          <img 
            src={work.image} 
            alt={work.title} 
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105 ${
              isLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-sm scale-105'
            }`}
          />
          
          {/* Enhanced Hover Overlay */}
          <div className="absolute inset-0 bg-charcoal/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <button className="bg-cream text-charcoal px-8 py-4 rounded-full font-medium transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-100 shadow-xl flex items-center gap-3 border border-charcoal/10">
              Explore Piece <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-between items-start px-2 gap-6">
        <div className="flex-1">
          <h3 className="text-3xl font-serif italic group-hover:text-charcoal transition-colors leading-tight">{work.title}</h3>
          <p className="text-sm text-charcoal/50 uppercase tracking-widest mt-2 font-medium flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${work.color} shrink-0`}></span>
            {work.category}
          </p>
        </div>
        <span className="text-sm font-medium border border-charcoal/20 rounded-full px-4 py-1 mt-1 whitespace-nowrap">{work.year}</span>
      </div>
    </div>
  );
};

interface GalleryProps {
  onViewArchive?: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onViewArchive }) => {
  const [selectedPiece, setSelectedPiece] = useState<ArtPiece | null>(null);

  return (
    <section id="gallery" className="py-24 px-6 bg-cream">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-charcoal/10 pb-8">
          <h2 className="font-serif text-5xl md:text-6xl">Selected Works</h2>
          <p className="text-charcoal/60 mt-4 md:mt-0 font-sans tracking-tight">2022 — Present Collection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {works.map((work, index) => (
            <GalleryCard 
              key={work.id} 
              work={work} 
              index={index} 
              onClick={setSelectedPiece} 
            />
          ))}
        </div>

        <div className="mt-24 text-center">
          <button 
            onClick={onViewArchive}
            className="inline-block border-b border-charcoal pb-1 text-lg font-serif italic hover:text-lavender transition-colors"
          >
            View Complete Archive
          </button>
        </div>
      </div>

      {/* Detailed View Modal */}
      {selectedPiece && (
        <ProjectModal work={selectedPiece} onClose={() => setSelectedPiece(null)} />
      )}
    </section>
  );
};
