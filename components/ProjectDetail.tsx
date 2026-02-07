import React, { useEffect, useRef, useState } from 'react';
import { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  onNext?: () => void;
  isLast?: boolean;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onClose, onNext, isLast }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' });
      }
      setIsVisible(true);
    }, 40);
    return () => clearTimeout(timer);
  }, [project.id]);

  // Logic to determine which images to show. 
  // For project '4' (Editorial Book), we remove ALL images from the detail view.
  const allImages = project.id === '4' 
    ? [] 
    : [project.imageUrl, ...(project.additionalImages || [])];
    
  const isIllustration = project.category === 'Illustration';
  const isEditorialBook = project.id === '4';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 bg-black/98 backdrop-blur-3xl transition-opacity duration-500">
      <div 
        ref={scrollContainerRef}
        className="relative w-full h-full max-w-7xl md:max-h-[92vh] overflow-y-auto md:rounded-[3rem] bg-[#080808] border border-white/5 shadow-2xl scrollbar-hide text-[#F6F1E9] transition-all duration-500"
      >
        {/* Fixed Close Control */}
        <div className="sticky top-0 w-full flex justify-end p-6 md:p-10 z-[110] pointer-events-none">
          <button 
            onClick={onClose}
            className="pointer-events-auto w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-zinc-200 text-black transition-all shadow-2xl hover:scale-110 active:scale-90"
            aria-label="Close modal"
          >
            <span className="text-lg font-bold">✕</span>
          </button>
        </div>

        {/* Hero Section */}
        <div 
          className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col px-6 md:px-20 pb-20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-x-12 gap-y-4 mb-12 pt-4 border-b border-white/5 pb-8">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-zinc-500">Category</span>
              <p className="font-sketch text-emerald-400 text-xl font-bold tracking-widest uppercase">{project.category}</p>
            </div>
          </div>

          {/* Title */}
          <h2 className="font-display text-6xl md:text-[9rem] font-bold tracking-tightest leading-[0.85] text-white mb-16 break-words">
            {project.title}
          </h2>

          {/* Abstract / Concept */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-white font-bold uppercase tracking-[0.4em] text-[10px]">The Summary</span>
              <p className="text-xl md:text-2xl font-display font-medium text-white leading-snug">
                {project.description}
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 space-y-6">
               <span className="text-white font-bold uppercase tracking-[0.4em] text-[10px]">The Concept</span>
               <div className="h-px w-full bg-white/5" />
               {project.longDescription && (
                <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-light">
                  {project.longDescription}
                </p>
              )}
            </div>
          </div>

          {/* Documentation: Balanced Grid */}
          <div className="space-y-12">
            <div className="flex items-center gap-8">
              <h4 className="text-white uppercase tracking-[0.5em] text-[10px] font-bold whitespace-nowrap">Process & Outcome</h4>
              <div className="h-px flex-grow bg-white/5" />
            </div>

            <div className="flex flex-col gap-12">
              {/* Primary Image: Centered and Heroic */}
              {allImages.length > 0 && (
                <div className={`w-full ${isIllustration ? 'max-w-2xl' : 'max-w-5xl'} mx-auto rounded-[2rem] overflow-hidden border border-white/5 bg-zinc-900 shadow-xl transition-all duration-700 hover:scale-[1.01]`}>
                  <img 
                    src={allImages[0]} 
                    alt={`${project.title} Hero`} 
                    className="w-full h-auto block"
                    crossOrigin="anonymous"
                    loading="lazy"
                  />
                </div>
              )}

              {/* AnyFlip Iframe for Illustration Category (ID 2 usually) */}
              {isIllustration && (
                <div className="w-full flex justify-center mt-8">
                  <div className="relative w-full max-w-[550px] aspect-[550/350] rounded-[1.5rem] overflow-hidden shadow-2xl border border-white/10 bg-black">
                    <iframe 
                      style={{ width: '100%', height: '100%' }} 
                      src="https://online.anyflip.com/lbddf/uvpn/index.html"  
                      scrolling="no" 
                      frameBorder="0" 
                      allowTransparency={true} 
                      allowFullScreen={true}
                      title="Flipbook viewer"
                    ></iframe>
                  </div>
                </div>
              )}

              {/* Specific AnyFlip Iframe for Editorial Book (ID 4) */}
              {isEditorialBook && (
                <div className="w-full flex justify-center mt-8">
                  <div className="relative w-full max-w-[550px] aspect-[550/350] rounded-[1.5rem] overflow-hidden shadow-2xl border border-white/10 bg-black">
                    <iframe 
                      style={{ width: '100%', height: '100%' }} 
                      src="https://online.anyflip.com/lbddf/bnpm/index.html"  
                      scrolling="no" 
                      frameBorder="0" 
                      allowTransparency={true} 
                      allowFullScreen={true}
                      title="Editorial Book Flipbook"
                    ></iframe>
                  </div>
                </div>
              )}

              {/* Secondary Images: Two-column grid */}
              {allImages.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  {allImages.slice(1).map((img, i) => (
                    <div 
                      key={`${project.id}-img-${i}`} 
                      className="relative overflow-hidden rounded-[1.5rem] bg-zinc-900 shadow-lg border border-white/5 transition-all duration-700 hover:scale-[1.02]"
                    >
                      <img 
                        src={img} 
                        alt={`${project.title} Process ${i + 1}`} 
                        className="w-full h-auto block" 
                        crossOrigin="anonymous"
                        loading="lazy"
                      />
                      <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[9px] font-bold bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 uppercase tracking-widest text-white/70">
                          Fig. {i + 2}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          {onNext && (
            <div className="mt-32 pt-12 border-t border-white/5 flex justify-end">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="group flex items-center gap-5 text-white transition-all duration-500"
              >
                <div className="flex flex-col items-end">
                  <span className="font-display text-3xl md:text-4xl font-bold transition-all duration-500 group-hover:-translate-x-1">
                    {isLast ? 'Exit Gallery' : 'Next Project'}
                  </span>
                </div>
                <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-2xl ${isLast ? 'bg-zinc-800 text-white' : 'bg-emerald-500 text-white group-hover:scale-110'}`}>
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="3" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className={`transition-transform duration-500 ${isLast ? 'rotate-180' : 'group-hover:translate-x-1'}`}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};