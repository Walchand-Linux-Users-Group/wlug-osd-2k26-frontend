import React, { useState, useEffect } from 'react';

const BackgroundWrapper = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Only run this listener on desktop to save performance
    if (window.matchMedia("(pointer: fine)").matches) {
      const updateMousePosition = (ev) => {
        setMousePosition({ x: ev.clientX, y: ev.clientY });
      };
      window.addEventListener('mousemove', updateMousePosition);
      return () => {
        window.removeEventListener('mousemove', updateMousePosition);
      };
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-wlugDark text-slate-200">
      
      {/* 1. Ambient Background Glow (Keep this, it looks good on mobile) */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-wlugOrange rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-orange-500 rounded-full mix-blend-screen filter blur-[120px] opacity-15 animate-blob animation-delay-4000"></div>
      </div>

      {/* 2. Grid Pattern */}
      <div className="fixed inset-0 z-0 bg-grid-white pointer-events-none opacity-40"></div>

      {/* 3. Mouse Follower Spotlight - DISABLED ON MOBILE */}
      {/* Added 'hidden md:block' to completely remove it from phone layout */}
      <div 
        className="hidden md:block pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 102, 0, 0.08), transparent 40%)`
        }}
      />

      {/* 4. Content */}
      <div className="relative z-20">
        {children}
      </div>
    </div>
  );
};

export default BackgroundWrapper;