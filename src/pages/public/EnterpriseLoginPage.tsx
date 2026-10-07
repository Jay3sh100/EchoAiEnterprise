import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Lock, Mail } from 'lucide-react';
import ThreeBackground from './components/ThreeBackground';
import { useAuth } from '../../authentication/hooks/useAuth';
import { MOCK_USERS } from '../../authentication/mock/mockUsers';

import { PermissionEngine } from '../../services/auth/PermissionEngine';

export default function EnterpriseLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [error, setError] = useState('');

  const handleDemoLogin = async (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setIsTransitioning(true);
    
    // Simulate AI connection delay and transition
    setTimeout(async () => {
      try {
        const user = MOCK_USERS.find(u => u.email.toLowerCase() === demoEmail.toLowerCase());
        if (!user) {
          throw new Error("User not found");
        }
        login(user);
        
        const role = user.currentOrganization?.role || '';
        const normalizedRole = PermissionEngine.normalizeRole(role);
        
        let path = '/projects';
        switch (normalizedRole) {
          case 'Super Admin': path = '/admin'; break;
          case 'Organization Owner': path = '/dashboard/organization-owner'; break;
          case 'Business Analyst': path = '/dashboard/business-analyst'; break;
          case 'Product Manager': path = '/dashboard/product-manager'; break;
          case 'Project Manager': path = '/pm/dashboard'; break;
          case 'Developer': path = '/developer'; break;
          case 'QA': path = '/dashboard/qa'; break;
          case 'Executive': path = '/dashboard/executive'; break;
          case 'Client': path = '/dashboard/client'; break;
          default: path = '/projects';
        }

        navigate(path);
      } catch (err) {
        setIsTransitioning(false);
        console.error(err);
      }
    }, 1500);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      handleDemoLogin(email, password);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050816] overflow-hidden selection:bg-[#00E5FF]/30 text-white font-sans flex items-center justify-center">
      
      <ThreeBackground />

      {/* Hologram Fade out overlay */}
      {isTransitioning && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-[#050816] z-50 flex items-center justify-center"
        >
          <motion.div 
            animate={{ scale: [1, 1.5, 2], opacity: [1, 0.5, 0] }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="w-32 h-32 rounded-full border-2 border-[#00E5FF] shadow-[0_0_50px_rgba(0,229,255,0.5)]"
          />
        </motion.div>
      )}

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20 w-full max-w-md mx-auto p-4"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00E5FF] to-[#7C3AED]"></div>
          
          <div className="flex items-center gap-2 mb-8 justify-center">
            <Sparkles size={24} className="text-[#00E5FF]" />
            <span className="text-2xl font-black tracking-tight text-white">EchoAI</span>
          </div>

          <h2 className="text-center text-xl font-bold text-white mb-6">Organization Login</h2>

          <form onSubmit={handleManualSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Organization Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-[#00E5FF] transition-colors"
                  placeholder="name@organization.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-[#00E5FF] transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-medium pt-2">
              <label className="flex items-center gap-2 text-[#94a3b8] cursor-pointer">
                <input type="checkbox" className="rounded border-white/10 bg-black/40 text-[#00E5FF] focus:ring-[#00E5FF]" />
                Remember Me
              </label>
              <a href="#" className="text-[#00E5FF] hover:text-white transition-colors">Forgot Password?</a>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AED] text-white font-bold rounded-xl py-3 mt-4 hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all flex items-center justify-center gap-2"
            >
              Login <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10">
            <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-wider mb-4 text-center">Demo Access</h3>
            
            <div className="grid grid-cols-2 gap-2">
              {[
                { role: 'Owner', e: 'owner@echoai.demo', p: 'Owner@123' },
                { role: 'BA', e: 'ba@echoai.demo', p: 'BA@123' },
                { role: 'PM', e: 'pm@echoai.demo', p: 'PM@123' },
                { role: 'Product', e: 'product@echoai.demo', p: 'Product@123' },
                { role: 'Dev', e: 'developer@echoai.demo', p: 'Dev@123' },
                { role: 'QA', e: 'qa@echoai.demo', p: 'QA@123' },
                { role: 'Exec', e: 'executive@echoai.demo', p: 'Exec@123' },
                { role: 'Client', e: 'client@echoai.demo', p: 'Client@123' },
                { role: 'Super Admin', e: 'admin@echoai.ai', p: 'Admin@123', special: true },
              ].map(demo => (
                <button
                  key={demo.role}
                  onClick={() => handleDemoLogin(demo.e, demo.p)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold text-center border transition-colors ${
                    demo.special 
                      ? 'bg-[#7C3AED]/20 border-[#7C3AED]/50 text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white col-span-2'
                      : 'bg-white/5 border-white/10 text-[#94a3b8] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {demo.role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
