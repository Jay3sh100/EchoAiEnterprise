import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import ThreeBackground from './components/ThreeBackground';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/enterprise/login');
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050816] overflow-hidden selection:bg-[#00E5FF]/30 text-white font-sans">
      
      {/* Dynamic 3D Background */}
      <ThreeBackground />

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-4 md:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-5xl"
        >
          {/* Logo / Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2"
          >
            <Sparkles size={16} className="text-[#00E5FF]" />
            <span className="text-xs font-bold tracking-widest uppercase text-white/80">EchoAI Enterprise</span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6">
            AI Operating System<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#7C3AED]">
              for Software Delivery
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-[#94a3b8] font-medium max-w-2xl mb-12 leading-relaxed">
            Transform meetings, requirements, decisions, risks and project intelligence into one connected AI workspace.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button 
              onClick={handleStart}
              className="relative group px-8 py-4 rounded-2xl bg-white/5 border border-white/10 overflow-hidden backdrop-blur-md hover:border-[#00E5FF]/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,229,255,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/20 to-[#7C3AED]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative flex items-center gap-3">
                <span className="text-base font-bold text-white tracking-wide">START WITH ENTERPRISE</span>
                <ArrowRight size={18} className="text-[#00E5FF] group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300 font-medium">
              Explore Individual
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
