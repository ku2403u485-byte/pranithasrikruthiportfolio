import React, { useRef, useState } from 'react';

declare var html2pdf: any;

export const Resume: React.FC = () => {
  const printableRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const designSkills = [
    'Editorial Design',
    'Typography',
    'Poster Design',
    'Book Design',
    'Layout Systems',
    'Illustration (basic)'
  ];

  const softwareSkills = [
    'Adobe Illustrator',
    'Photoshop',
    'InDesign',
    'Figma'
  ];

  const softSkills = [
    'Communication',
    'Leadership',
    'Problem Solving',
    'Time Management',
    'Adaptability'
  ];

  const handleDownloadPDF = () => {
    if (!printableRef.current || isDownloading) return;

    setIsDownloading(true);

    // Small delay to ensure any UI updates (like button state) are handled
    setTimeout(() => {
      const element = printableRef.current;
      if (!element) return;

      // Ensure the element is perfectly sized for capture
      // We calculate the ratio based on the physical size of the element
      const rect = element.getBoundingClientRect();
      const actualWidth = rect.width;
      const actualHeight = rect.height;
      const ratio = actualHeight / actualWidth;

      // A4 width is 210mm. We calculate height to match the content's aspect ratio.
      const pdfWidth = 210;
      // Adding a 2mm safety buffer to the height to ensure no bottom-clipping
      const pdfHeight = (210 * ratio) + 2; 

      const opt = {
        margin: 0,
        filename: 'Pranitha_Srikruthi_Resume.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { 
          scale: 3, // High scale for crisp text
          useCORS: true, 
          scrollY: 0,
          scrollX: 0,
          windowWidth: 850, // Lock window width to match our container's max-width
          logging: false,
          letterRendering: true,
          backgroundColor: '#ffffff'
        },
        jsPDF: { 
          unit: 'mm', 
          format: [pdfWidth, pdfHeight], 
          orientation: 'portrait',
          compress: true
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      html2pdf()
        .set(opt)
        .from(element)
        .save()
        .then(() => {
          setIsDownloading(false);
        })
        .catch((err: any) => {
          console.error('PDF Generation failed:', err);
          setIsDownloading(false);
        });
    }, 400);
  };

  return (
    <section 
      id="resume" 
      className="section-beige px-6 py-40 max-w-full mx-auto scroll-mt-0 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Printable Container - Formal White Theme */}
        <div 
          ref={printableRef} 
          className="bg-white p-12 md:p-16 border border-zinc-200 text-[#1a1a1a] mx-auto pb-20"
          style={{ width: '100%', maxWidth: '850px', boxSizing: 'border-box' }}
        >
          {/* Top Contact Bar - Formal Header */}
          <div className="flex flex-col md:flex-row justify-between items-end pb-8 border-b-2 border-black mb-12 gap-6">
            <div className="space-y-2 text-left">
              <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-black">Pranitha Srikruthi</h3>
              <p className="font-sans text-emerald-700 text-lg font-bold uppercase tracking-[0.2em]">Visual Communication</p>
            </div>
            <div className="text-right space-y-1 font-sans text-[12px] font-medium text-zinc-600 tracking-widest">
              <p className="uppercase tracking-widest">+91 89194 89957</p>
              <p className="normal-case">pranithasrikruthiparupalli@gmail.com</p>
              <p className="uppercase tracking-widest">India</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            {/* Left Column: Profile & Main Content */}
            <div className="md:col-span-8 space-y-12">
              
              {/* Profile Section */}
              <div className="space-y-4">
                <h4 className="font-sans font-black text-[11px] uppercase tracking-[0.3em] text-zinc-400">Professional Profile</h4>
                <p className="font-sans text-[15px] leading-relaxed text-zinc-800 font-medium">
                  Visual Communication student focused on graphic design, typography, and editorial systems. Interested in building concept-driven visual identities and publication design. Seeking opportunities to gain industry experience through internships and apprenticeships.
                </p>
              </div>

              {/* Education Section */}
              <div className="space-y-6">
                <h4 className="font-sans font-black text-[11px] uppercase tracking-[0.3em] text-zinc-400">Education</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h5 className="font-display text-xl font-bold text-black">Unitedworld Institute of Design</h5>
                    <span className="font-sans text-[11px] font-bold text-zinc-500">2024 – PRESENT</span>
                  </div>
                  <p className="font-sans text-[14px] text-zinc-600 font-semibold italic">Karnavati University — B.Des Visual Communication</p>
                </div>
              </div>

              {/* Involvement Section */}
              <div className="space-y-6">
                 <h4 className="font-sans font-black text-[11px] uppercase tracking-[0.3em] text-zinc-400">Involvement</h4>
                 <div className="space-y-2">
                   <h5 className="font-display text-lg font-bold text-black">Student Portfolio Curation</h5>
                   <p className="font-sans text-[14px] text-zinc-600 leading-relaxed font-medium">
                     Developing visual systems for academic projects and exploring experimental typography through self-initiated studies. Focus on structured layout design and consistent visual language.
                   </p>
                 </div>
              </div>
            </div>

            {/* Right Column: Skills & Image */}
            <div className="md:col-span-4 space-y-12">
              
              {/* Profile Photo */}
              <div className="pb-4">
                <div className="w-full aspect-[4/5] bg-zinc-50 border border-zinc-100 overflow-hidden">
                  <img 
                    src="https://i.ibb.co/KcBm9vTF/portfolio-pic-of-myself.jpg" 
                    alt="Pranitha Srikruthi" 
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                </div>
              </div>

              {/* Technical Skills */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h4 className="font-sans font-black text-[11px] uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-100 pb-2">Expertise</h4>
                  <ul className="space-y-2">
                    {designSkills.map((skill) => (
                      <li key={skill} className="font-sans text-[13px] font-bold text-zinc-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-sans font-black text-[11px] uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-100 pb-2">Toolbox</h4>
                  <div className="flex flex-wrap gap-2">
                    {softwareSkills.map((item) => (
                      <span key={item} className="text-[10px] font-bold text-zinc-500 bg-zinc-50 px-2.5 py-1 border border-zinc-100">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-sans font-black text-[11px] uppercase tracking-[0.3em] text-zinc-400 border-b border-zinc-100 pb-2">Soft Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {softSkills.map((skill) => (
                      <span key={skill} className="text-[10px] font-bold text-emerald-700/70 border border-emerald-100 px-2.5 py-1">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mt-16" data-html2canvas-ignore="true">
          <button 
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className={`group px-10 py-5 bg-black text-white hover:bg-zinc-800 transition-all rounded-full font-bold text-[11px] uppercase tracking-[0.4em] flex items-center gap-4 ${isDownloading ? 'opacity-50 cursor-wait' : ''}`}
          >
            {isDownloading ? 'Preparing Document...' : 'Download Resume'}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-0.5 transition-transform">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};