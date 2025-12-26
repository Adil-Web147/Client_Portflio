import React, { useState, useEffect } from 'react';
import { PROFILE } from '../../constants';
import { motion } from 'framer-motion';
import { Download, ChevronRight } from 'lucide-react';

const Home = ({ setActiveSection }) => {
  const [displayText, setDisplayText] = useState('');
  const fullName = PROFILE.name.toUpperCase();
  
  useEffect(() => {
    let currentIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const currentFullText = fullName;
      
      if (isDeleting) {
        setDisplayText(currentFullText.substring(0, currentIndex));
        currentIndex--;
      } else {
        setDisplayText(currentFullText.substring(0, currentIndex + 1));
        currentIndex++;
      }

      let typeSpeed = 200;
      if (isDeleting) typeSpeed /= 2;

      if (!isDeleting && currentIndex === currentFullText.length) {
        isDeleting = true;
        typeSpeed = 3000;
      } else if (isDeleting && currentIndex === 0) {
        isDeleting = false;
        typeSpeed = 500;
      }

      timeoutId = setTimeout(type, typeSpeed);
    };

    timeoutId = setTimeout(type, 500);

    return () => clearTimeout(timeoutId);
  }, [fullName]);

  return (
    <div className="h-full overflow-y-auto custom-scrollbar flex flex-col justify-center items-center md:items-start p-4 md:p-6 md:pl-20 text-center md:text-left">
      <motion.div
        className="w-full max-w-4xl pt-10 md:pt-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-block px-4 py-1 mb-6 border border-cyber-primary/30 rounded-full bg-cyber-primary/10 backdrop-blur-sm">
          <span className="text-cyber-primary font-orbitron tracking-widest text-xs md:text-sm animate-pulse">SYSTEM ONLINE</span>
        </div>
        
        <div className="min-h-16 md:min-h-32 mb-4 flex items-center justify-center md:justify-start w-full overflow-hidden">
          <h1 className="text-3xl sm:text-5xl md:text-8xl font-black font-orbitron tracking-tighter filter drop-shadow-[0_0_10px_rgba(0,243,255,0.3)] whitespace-nowrap">
  <span style={{
    background: 'linear-gradient(to right, #ffffff, #00f3ff, #ff00ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  }}>
    {displayText}
  </span>
  <span className="animate-pulse text-cyber-primary">_</span>
</h1>
        </div>
        
        <h2 className="text-base sm:text-xl md:text-3xl font-rajdhani font-semibold text-gray-300 mb-8 tracking-wide flex flex-wrap justify-center md:justify-start gap-2">
          <span className="text-cyber-secondary">&lt;</span> 
          <span>{PROFILE.title}</span>
          <span className="text-cyber-secondary">/&gt;</span>
        </h2>
        
        <p className="max-w-xl text-gray-400 mb-10 text-sm md:text-lg leading-relaxed mx-auto md:mx-0 px-4 md:px-0">
          Specializing in securing digital infrastructures and building intelligent systems. 
          Bridging the gap between DevOps automation and AI-driven security.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pb-20 md:pb-0 px-4 md:px-0 w-full sm:w-auto">
  <button 
    onClick={() => setActiveSection('projects')}
    className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-none border border-cyber-primary text-cyber-primary transition-all hover:bg-cyber-primary hover:text-black font-orbitron font-bold tracking-widest text-sm md:text-base w-full sm:w-auto"
    style={{ transform: 'skewX(-10deg)' }}
  >
    <span 
      className="inline-flex items-center justify-center gap-2 w-full"
      style={{ transform: 'skewX(10deg)' }}
    >
      VIEW PROTOCOLS <ChevronRight size={18} />
    </span>
    <div className="absolute inset-0 bg-cyber-primary/20 blur-lg group-hover:opacity-100 opacity-0 transition-opacity" />
  </button>
  
  <button 
    className="group relative px-8 py-3 bg-cyber-dark overflow-hidden rounded-none border border-white/20 text-white transition-all hover:border-cyber-secondary hover:text-cyber-secondary font-orbitron font-bold tracking-widest text-sm md:text-base w-full sm:w-auto"
    style={{ transform: 'skewX(-10deg)' }}
  >
    <span 
      className="inline-flex items-center justify-center gap-2 w-full"
      style={{ transform: 'skewX(10deg)' }}
    >
      DOWNLOAD CV <Download size={18} />
    </span>
  </button>
</div>
      </motion.div>
    </div>
  );
};

export default Home;
