import React, { useState, useEffect } from 'react';

const BackgroundWrapper = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (ev) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    // UPDATED: Using the Zinc variable from CSS
    <div className="relative min-h-screen w-full overflow-hidden bg-wlugDark text-slate-200">
      
      {/* 1. Ambient Background Glow (Orange Only) */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        
        {/* Blob 1: Top Left - Pure WLUG Orange */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-wlugOrange rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-blob"></div>
        
        {/* Blob 2: Bottom Right - Slightly lighter orange/yellow for depth */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-orange-500 rounded-full mix-blend-screen filter blur-[120px] opacity-15 animate-blob animation-delay-4000"></div>
        
      </div>

      {/* 2. Grid Pattern Overlay */}
      <div className="fixed inset-0 z-0 bg-grid-white pointer-events-none"></div>

      {/* 3. Mouse Follower Spotlight */}
      <div 
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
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