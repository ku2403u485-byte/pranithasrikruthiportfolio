import React, { useState, useEffect } from 'react';
import { PROJECTS } from './constants';
import { ProjectCard } from './components/ProjectCard';
import { StarDoodle, SquiggleDoodle, CircleDoodle } from './components/Doodles';
import { Project } from './types';
import { ProjectDetail } from './components/ProjectDetail';
import { Resume } from './components/Resume';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const sections = ['hero', 'about', 'projects', 'resume', 'contact'];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 100);

      // Determine current section
      const sectionElements = sections.map(id => document.getElementById(id));
      const scrollPosition = scrollY + window.innerHeight / 2;

      let index = 0;
      sectionElements.forEach((el, i) => {
        if (el && scrollPosition >= el.offsetTop) {
          index = i;
        }
      });
      setCurrentSectionIndex(index);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex(p => p.id === selectedProject.id);
    if (currentIndex < PROJECTS.length - 1) {
      setSelectedProject(PROJECTS[currentIndex + 1]);
    } else {
      setSelectedProject(null);
      scrollToSection('projects');
    }
  };

  const currentIndex = selectedProject ? PROJECTS.findIndex(p => p.id === selectedProject.id) : -1;
  const isLastProject = currentIndex === PROJECTS.length - 1;

  return (
    <div className="relative min-h-screen">
      {/* Bottom Progress Indicator - Minimalist White Theme */}
      <div 
        className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] transition-all duration-1000 pointer-events-none hidden md:block ${isScrolled ? 'opacity-100' : 'opacity-0 translate-y-10'}`}
      >
        <div className="bg-black/40 backdrop-blur-xl px-10 py-5 rounded-full border border-white/10 flex items-center gap-10 shadow-2xl">
          {/* Section Number */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="font-display text-lg font-black text-white block">0{currentSectionIndex + 1}</span>
              <svg className="absolute -bottom-1 left-0 w-full h-1 overflow-visible" viewBox="0 0 40 4">
                <path d="M2 2 Q 10 1, 20 2 T 38 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-white opacity-40" />
              </svg>
            </div>
            
            {/* Horizontal Progress Bar */}
            <div className="w-32 h-[2px] bg-white/10 relative rounded-full overflow-hidden">
               <div 
                  className="absolute top-0 left-0 h-full bg-white transition-all duration-500 ease-out"
                  style={{ width: `${((currentSectionIndex + 1) / sections.length) * 100}%` }}
               />
            </div>
            
            <span className="font-display text-xs font-bold text-white/40">0{sections.length}</span>
          </div>

          {/* Section Title with subtle Highlight */}
          <div className="relative flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-white/5 rotate-1 scale-y-110 scale-x-125 blur-[1px] rounded-[10%] transition-transform duration-700" 
                 style={{ transform: `rotate(${currentSectionIndex % 2 === 0 ? '-2deg' : '2deg'}) scale(1.1)` }} />
            
            <span className="uppercase tracking-[0.4em] text-[10px] font-black text-white transition-all duration-500 relative z-10 whitespace-nowrap">
              {sections[currentSectionIndex]}
            </span>
          </div>
        </div>
      </div>

      {/* Brand Mark "PS" - Top Left */}
      <div id="hero" className="absolute top-8 left-8 md:top-12 md:left-12 z-40">
        <span 
          className="font-display font-bold text-2xl md:text-4xl tracking-tighter cursor-pointer select-none group text-[#F6F1E9]" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          PS<span className="opacity-0 group-hover:opacity-100 transition-opacity font-sketch ml-1 text-zinc-500">.</span>
        </span>
      </div>

      {/* Dynamic Header - Fixed to Top */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 pointer-events-none ${isScrolled ? 'pt-4' : 'pt-0'}`}>
        <div className={`max-w-7xl mx-auto px-4 md:px-12 flex items-center transition-all duration-1000 ease-in-out ${isScrolled ? 'justify-center' : 'justify-center md:justify-end'}`}>
          {/* Navigation Bar */}
          <nav className={`flex gap-4 md:gap-10 pointer-events-auto transition-all duration-1000 ease-in-out ${isScrolled ? 'bg-white/80 backdrop-blur-md px-6 py-3 md:px-8 md:py-4 rounded-full shadow-lg border border-black/5' : 'p-8 md:p-12'}`}>
            {['about', 'projects', 'resume', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`uppercase tracking-[0.2em] text-[9px] md:text-xs font-bold transition-all duration-500 relative group whitespace-nowrap ${isScrolled ? 'text-zinc-600 hover:text-black' : 'text-[#F6F1E9] hover:text-zinc-400'}`}
              >
                {item}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-black' : 'bg-[#F6F1E9]'}`}></span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-black relative flex flex-col items-center justify-center px-6 pt-32 pb-20 md:pt-48 md:pb-48 text-center min-h-screen overflow-hidden">
        <div className="absolute top-20 left-[10%] w-64 h-64 bg-white/5 blur-3xl rounded-full -z-10" />
        <div className="absolute bottom-20 right-[15%] w-96 h-96 bg-zinc-800/10 blur-3xl rounded-full -z-10" />
        
        <StarDoodle isDark className="absolute top-40 left-[15%] opacity-40 hidden md:block" />
        <CircleDoodle isDark className="absolute bottom-40 right-[20%] opacity-20 hidden md:block" />
        
        <div className="flex flex-col items-center max-w-5xl mx-auto relative z-10">
          <span className="uppercase tracking-[0.5em] text-zinc-300 text-[10px] md:text-xs font-bold mb-10">
            Graphic design and Visual communication
          </span>
          
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-[9.5rem] tracking-tight mb-14 text-white leading-[0.85] px-4">
            Pranitha<br/>Srikruthi
          </h1>
          
          <div className="relative max-w-3xl">
             <p className="text-zinc-400 font-medium text-xs md:text-base uppercase tracking-[0.3em] leading-relaxed font-sans px-4">
              Visual Communication student exploring <span className="text-white">typography</span>, <span className="text-white">layout</span>, and <span className="text-white">visual systems</span>.
            </p>
            <SquiggleDoodle isDark className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-40 opacity-20" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-beige px-6 py-40 max-w-full mx-auto scroll-mt-0 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            <div className="relative inline-block px-4">
              <h2 className="font-display text-5xl md:text-7xl font-bold text-[#121212] leading-tight">About</h2>
              <div className="w-12 h-1 bg-black/10 rounded-full mt-8" />
            </div>

            <div className="px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
               <div className="relative flex justify-center lg:justify-start">
                 <div className="w-full max-w-md lg:max-w-none aspect-[4/5] rounded-[2rem] overflow-hidden border-[8px] md:border-[16px] border-white shadow-2xl transition-transform duration-700 bg-zinc-100">
                    <img 
                      src="https://i.ibb.co/KcBm9vTF/portfolio-pic-of-myself.jpg" 
                      alt="Pranitha Srikruthi" 
                      className="w-full h-full object-cover transition-all duration-700"
                    />
                 </div>
               </div>
               
               <div className="space-y-12">
                  <div className="space-y-8 text-lg md:text-2xl text-zinc-800 leading-relaxed font-light">
                    <p className="font-display italic">
                      "I believe design is about more than just aesthetics; it's about building meaningful connections through visual clarity."
                    </p>
                    <p className="text-zinc-600 text-base md:text-xl">
                      I am a Visual Communication student with a strong interest in graphic design. My work focuses on typography, layout, and visual storytelling, exploring how design can communicate ideas clearly and effectively.
                    </p>
                    <p className="text-zinc-600 text-base md:text-xl">
                      I enjoy working with type, composition, and visual systems, and I like experimenting with layouts while maintaining clarity and purpose.
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-black px-6 py-40 max-w-full mx-auto scroll-mt-0">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24 px-4 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <h2 className="font-display text-5xl md:text-8xl font-bold text-white tracking-tighter">Projects</h2>
            </div>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10 px-4">
            {PROJECTS.map((project) => (
              <div key={project.id} className="break-inside-avoid">
                <ProjectCard 
                  project={project} 
                  onClick={(p) => setSelectedProject(p)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <Resume />

      {/* Contact Section */}
      <section id="contact" className="section-black px-6 py-40 max-w-full mx-auto scroll-mt-0 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-20 lg:gap-x-12 px-4">
            <div className="lg:col-span-6 order-1">
              <div className="space-y-6 mb-20">
                <h2 className="font-display text-5xl md:text-8xl font-bold text-white tracking-tighter">Get in Touch</h2>
              </div>
              
              <form 
                action="https://formspree.io/f/mykprawe" 
                method="POST"
                className="space-y-10"
              >
                <div className="space-y-4">
                  <label className="text-white uppercase tracking-[0.4em] text-[12px] font-bold block ml-2">Name</label>
                  <input type="text" name="name" required className="w-full bg-black rounded-2xl px-8 py-6 text-white border border-white/20 focus:ring-4 focus:ring-white/10 transition-all shadow-sm text-lg font-light" />
                </div>
                <div className="space-y-4">
                  <label className="text-white uppercase tracking-[0.4em] text-[12px] font-bold block ml-2">Email address</label>
                  <input type="email" name="email" required className="w-full bg-black rounded-2xl px-8 py-6 text-white border border-white/20 focus:ring-4 focus:ring-white/10 transition-all shadow-sm text-lg font-light" />
                </div>
                <div className="space-y-4">
                  <label className="text-white uppercase tracking-[0.4em] text-[12px] font-bold block ml-2">Message</label>
                  <textarea name="message" required rows={5} className="w-full bg-black rounded-2xl px-8 py-6 text-white border border-white/20 focus:ring-4 focus:ring-white/10 transition-all resize-none shadow-sm text-lg font-light"></textarea>
                </div>
                <button type="submit" className="w-full bg-white hover:bg-zinc-200 text-black rounded-2xl py-8 font-bold text-[11px] uppercase tracking-[0.6em] transition-all shadow-xl hover:scale-[1.01] active:scale-95">
                  Send Message
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 space-y-16 order-2 flex flex-col justify-center pt-20">
              <div className="space-y-16">
                <div className="space-y-8">
                  <div>
                    <p className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold mb-4">Direct Email</p>
                    <a 
                      href="mailto:pranithasrikruthiparupalli@gmail.com" 
                      className="text-lg md:text-2xl text-white hover:text-emerald-400 transition-colors font-medium break-all"
                    >
                      pranithasrikruthiparupalli@gmail.com
                    </a>
                  </div>
                  
                  <div>
                    <p className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold mb-4">Phone</p>
                    <a href="tel:+918919489957" className="text-xl md:text-2xl text-white hover:text-emerald-400 transition-colors font-medium">
                      +91 89194 89957
                    </a>
                  </div>
                </div>

                <div className="space-y-8 pt-8 border-t border-white/10">
                  <p className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold">Social Platforms</p>
                  <div className="flex flex-col gap-6">
                    {['Behance', 'LinkedIn'].map(platform => (
                      <a 
                        key={platform}
                        href={
                          platform === 'Behance' ? 'https://www.behance.net/pranithparupal1' : 
                          'https://www.linkedin.com/in/pranitha-srikruthi-parupalli-b7b088377/'
                        } 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-display text-4xl md:text-5xl font-bold text-white hover:text-emerald-400 transition-all w-fit group flex items-center gap-4"
                      >
                        {platform}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 -translate-x-6 group-hover:translate-x-0 transition-all duration-500">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="section-black px-12 py-20 border-t border-white/5 text-zinc-500 text-[10px] font-bold uppercase tracking-[0.5em] flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex items-center gap-4">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)] animate-pulse" />
          <span className="text-zinc-400">Available for Opportunities</span>
        </div>
        <div className="flex gap-12 font-sans">
          <span className="opacity-40 hidden sm:block">India</span>
        </div>
      </footer>

      {selectedProject && (
        <ProjectDetail 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
          onNext={handleNextProject}
          isLast={isLastProject}
        />
      )}
    </div>
  );
};

export default App;
