import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { MOCK_USERS, MOCK_PASSWORD } from '../mock/mockUsers';
import { Sparkles, BrainCircuit, Activity, Users, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Email address is required.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);

    // Mock API call delay
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (!user || password !== MOCK_PASSWORD) {
        setError('Invalid email or password. Please try again.');
        setIsLoading(false);
        return;
      }

      login(user);
      
      // Navigate to select org if multiple and no current selected, or to 'from' / role-based dashboard
      if (!user.currentOrganization && user.organizations.length > 1) {
        navigate('/select-organization', { replace: true });
      } else {
        // Redirect based on role
        const role = user.currentOrganization?.role;
        let redirectPath = from;
        
        // If they just logged in directly, send them to their specific dashboard
        if (from === '/dashboard' || from === '/') {
          switch(role) {
            case 'Super Admin': redirectPath = '/admin'; break;
            case 'Organization Owner': redirectPath = '/dashboard/organization-owner'; break;
            case 'CEO':
            case 'Chief Executive Officer':
            case 'CTO':
            case 'COO':
            case 'VP Engineering':
            case 'PMO Director':
            case 'Delivery Director':
            case 'Executive': redirectPath = '/dashboard/executive'; break;
            case 'Project Manager': redirectPath = '/pm/dashboard'; break;
            case 'Product Manager': redirectPath = '/dashboard/product-manager'; break;
            case 'Business Analyst': redirectPath = '/dashboard/business-analyst'; break;
            case 'Developer': redirectPath = '/developer'; break;
            case 'QA Engineer':
            case 'QA Lead':
            case 'Senior QA Engineer': redirectPath = '/dashboard/qa'; break;
            case 'Client': redirectPath = '/dashboard/client'; break;
            default: redirectPath = '/projects';
          }
        }
        navigate(redirectPath, { replace: true });
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex bg-[#050B14] text-white selection:bg-[#14b8a6] selection:text-black">
      {/* Left Side - Brand & Features (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden border-r border-white/5 bg-[#0A101D]">
        {/* Abstract Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#14b8a6]/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8b5cf6]/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#14b8a6] to-[#0d9488] flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.3)]">
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white">EchoAI<span className="text-[#14b8a6]">.</span></span>
          </div>

          <div className="max-w-xl">
            <h1 className="text-5xl font-black tracking-tight mb-6 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">
              AI Operating System for Software Delivery
            </h1>
            <p className="text-lg text-[#94a3b8] mb-12 leading-relaxed">
              One platform for meetings, requirements, project intelligence and enterprise delivery.
            </p>

            <div className="space-y-6">
              {[
                { icon: BrainCircuit, title: 'AI Meeting Intelligence', desc: 'Auto-extract requirements and decisions from transcripts.' },
                { icon: Sparkles, title: 'Requirement Intelligence', desc: 'AI-assisted PRD and FRD generation and traceability.' },
                { icon: Activity, title: 'AI Project Health', desc: 'Predictive analytics for delivery confidence and risk.' },
                { icon: Users, title: 'AI Agents & Workflows', desc: 'Automate repetitive tasks with specialized autonomous agents.' }
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-1">
                    <feature.icon size={16} className="text-[#14b8a6]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">{feature.title}</h3>
                    <p className="text-xs text-[#64748b]">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs font-medium text-[#64748b]">
          © {new Date().getFullYear()} EchoAI Enterprise. All rights reserved.
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 relative">
        <div className="w-full max-w-md relative z-10">
          
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl font-black text-white mb-2">Welcome back</h2>
            <p className="text-sm text-[#94a3b8]">Sign in to your enterprise workspace.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 bg-[#0f172a]/50 p-8 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl">
            
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Work Email Address</label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#475569] focus:outline-none focus:border-[#14b8a6] focus:ring-1 focus:ring-[#14b8a6] transition-all"
                autoComplete="email"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Password</label>
                <button 
                  type="button" 
                  onClick={() => navigate('/forgot-password')}
                  className="text-xs font-medium text-[#14b8a6] hover:text-[#0d9488] transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#475569] focus:outline-none focus:border-[#14b8a6] focus:ring-1 focus:ring-[#14b8a6] transition-all"
                autoComplete="current-password"
              />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-white/10 bg-[#1e293b] accent-[#14b8a6] cursor-pointer" />
              <label htmlFor="remember" className="text-xs text-[#94a3b8] cursor-pointer">Remember me for 30 days</label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(20,184,166,0.2)] hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? 'Signing In...' : 'Sign In'} <ArrowRight size={16} className={isLoading ? 'hidden' : ''} />
            </button>
            
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-transparent text-[#64748b]" style={{ background: '#0a101d' }}>Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white">
                <svg viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  <path d="M1 1h22v22H1z" fill="none"/>
                </svg>
                Google
              </button>
              <button type="button" className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white">
                <svg viewBox="0 0 23 23" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#f35325" d="M1 1h10v10H1z"/>
                  <path fill="#81bc06" d="M12 1h10v10H12z"/>
                  <path fill="#05a6f0" d="M1 12h10v10H1z"/>
                  <path fill="#ffba08" d="M12 12h10v10H12z"/>
                </svg>
                Microsoft
              </button>
            </div>

          </form>

          <p className="text-center text-xs text-[#64748b] mt-8">
            Need access? Contact your Organization Administrator.
          </p>

        </div>
      </div>
    </div>
  );
}
