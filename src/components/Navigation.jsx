import React from 'react';
import { Home, User, Briefcase, Code, Cpu, Mail } from 'lucide-react';

const Navigation = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <Home size={20} /> },
    { id: 'about', label: 'About', icon: <User size={20} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={20} /> },
    { id: 'projects', label: 'Projects', icon: <Code size={20} /> },
    { id: 'skills', label: 'Skills', icon: <Cpu size={20} /> },
    { id: 'contact', label: 'Contact', icon: <Mail size={20} /> },
  ];

  return (
    <nav className="fixed bottom-4 left-0 w-full z-50 flex justify-center pointer-events-none md:bottom-auto md:top-0 md:left-8 md:w-auto md:h-screen md:flex-col md:justify-center">
      <div className="pointer-events-auto backdrop-blur-md bg-cyber-dark/80 border border-white/10 rounded-2xl p-2 md:p-4 shadow-[0_0_20px_rgba(0,243,255,0.2)] flex md:flex-col justify-between md:justify-center gap-2 md:gap-6 w-[90%] md:w-auto">
        {navItems.map((item) => (
        <button
  key={item.id}
  onClick={() => setActiveSection(item.id)}
  className={`group relative flex items-center justify-center p-3 rounded-xl transition-all duration-300 ease-out
    ${activeSection === item.id 
      ? 'text-white shadow-[0_0_20px_rgba(0,243,255,0.5)]' 
      : 'text-gray-400 hover:text-white hover:bg-white/10'
    }`}
  style={activeSection === item.id ? {
    background: 'linear-gradient(135deg, rgba(0, 243, 255, 0.25), rgba(255, 0, 255, 0.15))',
    border: '1px solid rgba(0, 243, 255, 0.5)'
  } : {}}
>
            <span className="relative z-10">{item.icon}</span>
            
            <span className="absolute left-full ml-4 px-2 py-1 bg-cyber-dark border border-cyber-primary/30 text-cyber-primary text-sm rounded opacity-0 -translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 hidden md:block whitespace-nowrap font-orbitron tracking-wider">
              {item.label}
            </span>

            {activeSection === item.id && (
              <span className="absolute -bottom-1 w-1/2 h-1 bg-cyber-primary rounded-full md:hidden shadow-[0_0_10px_#00f3ff]"></span>
            )}
            {activeSection === item.id && (
              <span className="absolute -left-1 h-1/2 w-1 bg-cyber-primary rounded-full hidden md:block shadow-[0_0_10px_#00f3ff]"></span>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
