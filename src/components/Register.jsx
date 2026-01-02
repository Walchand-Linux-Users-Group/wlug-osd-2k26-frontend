import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import * as htmlToImage from 'html-to-image';
import { FaUser, FaEnvelope, FaPhone, FaUniversity, FaDownload, FaSpinner } from 'react-icons/fa';
import QRCode from "react-qr-code";
import html2canvas from 'html2canvas';

const Register = () => {
  // 1. State for Form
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

  // 3. Helper to generate Random ID (In real app, backend sends this)
  const generateID = () => {
    return 'OSD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate Backend API Call
    setTimeout(() => {
      const newId = generateID();
      setUniqueId(newId);
      setStatus('success');
      
      console.log("Payload sent to backend:", { ...formData, ticketId: newId });
    }, 2000);
  };

  // 4. Download Function using html2canvas
  // inside Register.jsx

const downloadTicket = () => {
  const node = ticketRef.current;
  if (!node) return;

  htmlToImage.toPng(node)
    .then((dataUrl) => {
      const link = document.createElement('a');
      link.download = `OSD26_Ticket.png`;
      link.href = dataUrl;
      link.click();
    })
    .catch((err) => {
      console.error('oops, something went wrong!', err);
    });
};

  return (
    <section id="register" className="py-24 px-6 relative z-30">
      <div className="container mx-auto max-w-6xl">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Secure Your <span className="text-wlugOrange">Spot</span>
          </h2>
          <p className="text-zinc-500">
            Fill in your details to generate your access pass.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT: THE FORM */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl"
          >
            {status !== 'success' ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Inputs (Same as before) */}
                <div className="relative group">
                  <FaUser className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                  <input type="text" name="name" required placeholder="Full Name" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all" />
                </div>
                <div className="relative group">
                  <FaEnvelope className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                  <input type="email" name="email" required placeholder="Email Address" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all" />
                </div>
                <div className="relative group">
                  <FaPhone className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                  <input type="tel" name="phone" required placeholder="Phone Number" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative group">
                    <FaUniversity className="absolute top-4 left-4 text-zinc-500 group-focus-within:text-wlugOrange transition-colors" />
                    <input type="text" name="college" placeholder="College Name" onChange={handleChange}
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-wlugOrange transition-all" />
                  </div>
                  <select name="year" onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-zinc-300 focus:outline-none focus:border-wlugOrange transition-all">
                    <option value="FY">First Year</option>
                    <option value="SY">Second Year</option>
                    <option value="TY">Third Year</option>
                    <option value="BTech">B.Tech</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-gradient-to-r from-wlugOrange to-orange-600 text-black font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,102,0,0.3)] disabled:opacity-70 flex justify-center items-center gap-2"
                >
                  {status === 'loading' ? <><FaSpinner className="animate-spin" /> GENERATING ID...</> : 'GENERATE TICKET'}
                </button>
              </form>
            ) : (
              <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                  <FaDownload className="text-3xl text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Registration Confirmed!</h3>
                <p className="text-zinc-400 mb-8">Your unique entry ID is <span className="text-wlugOrange font-mono">{uniqueId}</span></p>
                
                <button 
                  onClick={downloadTicket} 
                  className="px-8 py-3 bg-wlugOrange text-black font-bold rounded-full hover:bg-white transition-all shadow-[0_0_20px_rgba(255,102,0,0.4)]"
                >
                  Download Ticket Image
                </button>
                <p className="text-xs text-zinc-600 mt-4">Please present the downloaded image at the venue.</p>
              </div>
            )}
          </motion.div>


          {/* RIGHT: THE LIVE TICKET PREVIEW */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="sticky top-24"
          >
            {/* 5. Attach the Ref here to capture ONLY this div */}
            <div ref={ticketRef} id="ticket-node" className="relative w-full aspect-[16/9] bg-gradient-to-br from-[#1a1a1a] to-black rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex">
              
              {/* Left Stripe */}
              <div className="w-16 h-full bg-wlugOrange flex flex-col items-center justify-center gap-4 py-8 border-r border-dashed border-black/30">
                <span className="vertical-writing text-black font-black tracking-widest text-xl rotate-180" style={{ writingMode: 'vertical-rl' }}>
                  OSD 2K26
                </span>
              </div>

              {/* Main Ticket Content */}
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-between relative">
                 <div className="absolute right-0 bottom-0 opacity-5 text-9xl font-black text-white pointer-events-none">LINUX</div>

                 <div className="flex justify-between items-start">
                    <div>
                       <h3 className="text-xs text-wlugOrange font-mono mb-1">OFFICIAL ENTRY PASS</h3>
                       <h1 className="text-2xl md:text-3xl font-black italic text-white">OPEN SOURCE DAY</h1>
                    </div>
                    {/* QR Code Section */}
                    <div className="bg-white p-1 rounded-lg">
                      {uniqueId ? (
                         <QRCode value={uniqueId} size={64} />
                      ) : (
                         <div className="w-16 h-16 bg-zinc-200 animate-pulse rounded"></div>
                      )}
                    </div>
                 </div>

                 {/* User Details */}
                 <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                       <h4 className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Attendee</h4>
                       <p className="text-lg md:text-xl text-white font-mono font-bold truncate">
                          {formData.name || "YOUR NAME"}
                       </p>
                    </div>
                    <div>
                       <h4 className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">College</h4>
                       <p className="text-sm text-zinc-300 truncate">
                          {formData.college || "Your College"}
                       </p>
                    </div>
                 </div>

                 {/* ID Section */}
                 <div className="mt-auto pt-6 border-t border-white/5 flex justify-between items-end">
                    <div>
                      <h4 className="text-[10px] text-zinc-500 mb-1">UNIQUE ENTRY ID</h4>
                      <p className="font-mono text-wlugOrange tracking-widest text-sm">
                        {uniqueId || "WAITING..."}
                      </p>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] text-zinc-600">Scan for Entry</p>
                    </div>
                 </div>
              </div>
            </div>

            <p className="text-center text-zinc-600 text-sm mt-6">
              * This QR Code will be scanned at the entrance.
            </p>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Register;