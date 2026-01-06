import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaPhone, FaUniversity, FaDownload, FaSpinner, FaCheckCircle } from 'react-icons/fa';
import QRCode from "react-qr-code";
import html2canvas from 'html2canvas';

const Register = () => {
  // 1. State for Form Data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: 'Walchand College of Engineering',
    year: 'SY'
  });

  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [uniqueId, setUniqueId] = useState(null);
  
  // 2. Ref to capture the ticket for download
  const ticketRef = useRef(null);

  // 3. Helper to generate Random ID
  const generateID = () => {
    return 'OSD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 4. Handle Submit (Connects to Backend)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Generate ID here to send to backend
    const newId = generateID();

    try {
      // API CALL to your Node.js Backend
      // NOTE: Change URL to your deployed link later (e.g., https://osd-backend.render.com)
      const response = await fetch('https://wlug-osd-2026-backend.onrender.com/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ticketId: newId 
        }),
      });

      if (response.ok) {
        // Success: Show the Ticket
        setUniqueId(newId);
        setStatus('success');
      } else {
        const errorData = await response.json();
        alert(`Registration failed: ${errorData.error || 'Unknown error'}`);
        setStatus('idle');
      }

    } catch (error) {
      console.error("Connection Error:", error);
      alert("Failed to connect to server. Ensure Backend is running.");
      setStatus('idle');
    }
  };

  // 5. Download Function (High Quality)
  const downloadTicket = async () => {
    if (!ticketRef.current) return;

    try {
      const canvas = await html2canvas(ticketRef.current, {
        backgroundColor: '#000000', // Force black background for the image
        scale: 2,                   // High resolution (2x)
        useCORS: true,              // Allow external images
        logging: false,
      });

      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `OSD26_Ticket_${formData.name.replace(/\s+/g, '_') || 'Guest'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (error) {
      console.error("Ticket generation failed:", error);
      alert("Could not download ticket. Please take a screenshot.");
    }
  };

  return (
    <section id="register" className="py-24 px-4 md:px-6 relative z-30">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Secure Your <span className="text-wlugOrange">Spot</span>
          </h2>
          <p className="text-zinc-500">
            Fill in your details to generate your official access pass.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT COLUMN: THE FORM */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl shadow-2xl"
          >
            {status !== 'success' ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="relative group">
                  <FaUser className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                  <input type="text" name="name" required placeholder="Full Name" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all placeholder-zinc-600" />
                </div>

                {/* Email */}
                <div className="relative group">
                  <FaEnvelope className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                  <input type="email" name="email" required placeholder="Email Address" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all placeholder-zinc-600" />
                </div>

                {/* Phone */}
                <div className="relative group">
                  <FaPhone className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                  <input type="tel" name="phone" required placeholder="Phone Number" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all placeholder-zinc-600" />
                </div>

                {/* College & Year */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative group">
                    <FaUniversity className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                    <input type="text" name="college" placeholder="College Name" defaultValue="Walchand College of Engineering" onChange={handleChange}
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all placeholder-zinc-600" />
                  </div>
                  <select name="year" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-zinc-300 focus:outline-none focus:border-wlugOrange transition-all">
                    <option value="SY">Second Year</option>
                    <option value="TY">Third Year</option>
                    <option value="BTech">B.Tech</option>
                    <option value="FY">First Year</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-gradient-to-r from-wlugOrange to-orange-600 text-black font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,102,0,0.3)] disabled:opacity-70 flex justify-center items-center gap-2"
                >
                  {status === 'loading' ? <><FaSpinner className="animate-spin" /> PROCESSING...</> : 'GENERATE PASS'}
                </button>
              </form>
            ) : (
              // SUCCESS STATE
              <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                  <FaCheckCircle className="text-4xl text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">You're In!</h3>
                <p className="text-zinc-400 mb-8">
                  Your seat is confirmed. Your unique ID is <br/>
                  <span className="text-wlugOrange font-mono text-xl">{uniqueId}</span>
                </p>
                
                <button 
                  onClick={downloadTicket} 
                  className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all shadow-lg flex items-center justify-center gap-2 mx-auto"
                >
                  <FaDownload /> Download Ticket
                </button>
              </div>
            )}
          </motion.div>


          {/* RIGHT COLUMN: THE LIVE TICKET PREVIEW */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="sticky top-24"
          >
            {/* THIS DIV IS CAPTURED BY HTML2CANVAS */}
            <div ref={ticketRef} id="ticket-node" className="relative w-full aspect-[16/9] bg-gradient-to-br from-[#1a1a1a] to-black rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex">
              
              {/* Decorative Left Stripe */}
              <div className="w-12 md:w-16 h-full bg-wlugOrange flex flex-col items-center justify-center gap-4 py-8 border-r border-dashed border-black/30">
                <span className="vertical-writing text-black font-black tracking-widest text-lg md:text-xl rotate-180" style={{ writingMode: 'vertical-rl' }}>
                  OSD 2K26
                </span>
              </div>

              {/* Main Ticket Content */}
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between relative">
                 {/* Background Watermark */}
                 <div className="absolute right-0 bottom-0 opacity-5 text-8xl md:text-9xl font-black text-white pointer-events-none select-none">
                    LINUX
                 </div>

                 {/* Ticket Header */}
                 <div className="flex justify-between items-start">
                    <div>
                       <h3 className="text-[10px] md:text-xs text-wlugOrange font-mono mb-1 tracking-widest">OFFICIAL ENTRY PASS</h3>
                       <h1 className="text-2xl md:text-4xl font-black italic text-white tracking-tighter">OPEN SOURCE DAY</h1>
                    </div>
                    {/* QR Code Container (White box for contrast) */}
                    <div className="bg-white p-2 rounded-lg shadow-lg">
                      {uniqueId ? (
                         <QRCode value={uniqueId} size={60} />
                      ) : (
                         <div className="w-[60px] h-[60px] bg-zinc-200 animate-pulse rounded"></div>
                      )}
                    </div>
                 </div>

                 {/* User Details */}
                 <div className="grid grid-cols-2 gap-4 mt-4 relative z-10">
                    <div>
                       <h4 className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Attendee</h4>
                       <p className="text-lg md:text-xl text-white font-mono font-bold truncate pr-2">
                          {formData.name || "YOUR NAME"}
                       </p>
                    </div>
                    <div>
                       <h4 className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Affiliation</h4>
                       <p className="text-sm text-zinc-300 truncate pr-2">
                          {formData.college || "Your College"}
                       </p>
                    </div>
                 </div>

                 {/* Footer ID Section */}
                 <div className="mt-auto pt-4 md:pt-6 border-t border-white/5 flex justify-between items-end relative z-10">
                    <div>
                      <h4 className="text-[10px] text-zinc-500 mb-1">UNIQUE ENTRY ID</h4>
                      <p className="font-mono text-wlugOrange tracking-widest text-sm md:text-base">
                        {uniqueId || "WAITING FOR DATA..."}
                      </p>
                    </div>
                    <div className="text-right hidden md:block">
                       <p className="text-[10px] text-zinc-600">Authorized by WLUG</p>
                    </div>
                 </div>
              </div>
            </div>

            <p className="text-center text-zinc-600 text-xs mt-6 font-mono">
              * Please present this ticket at the registration desk.
            </p>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Register;