import React from 'react';

const SectionSeparator = ({ title }) => {
  return (
    <div className="relative py-20 flex items-center justify-center">
      {/* The Line */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-wlugOrange/50 to-transparent"></div>
      
      {/* The Badge */}
      <div className="relative z-10 px-6 py-2 bg-zinc-950 border border-wlugOrange/30 rounded-full text-wlugOrange font-mono text-xs tracking-[0.2em] uppercase">
        {title || "/// SECTION_BREAK ///"}
      </div>
    </div>
  );
};

export default SectionSeparator;