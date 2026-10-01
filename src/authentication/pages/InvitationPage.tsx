import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Building2, UserCircle, KeyRound, ArrowRight } from 'lucide-react';

export default function InvitationPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock invitation data
  const inviteData = {
    orgName: 'EchoAI',
    role: 'Product Manager',
    email: 'newuser@echoai.com',
    projectName: 'Project Alpha'
  };

  const handleAccept = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!password || password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setIsLoading(true);
    
    // Mock API
    setTimeout(() => {
      // In a real app, this would register them and log them in
      // For now, redirect to login
      navigate('/login');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B14] p-6 text-white selection:bg-[#14b8a6] selection:text-black relative overflow-hidden">
      <div className="absolute top-[30%] left-[10%] w-[30%] h-[30%] bg-[#14b8a6]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[30%] right-[10%] w-[30%] h-[30%] bg-[#8b5cf6]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-lg relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#14b8a6] to-[#0d9488] flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.3)]">
            <Sparkles size={24} className="text-white" />
          </div>
        </div>

        <div className="bg-[#0f172a]/50 p-8 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-white mb-2">You've been invited</h2>
            <p className="text-sm text-[#94a3b8]">Join your team on EchoAI Enterprise.</p>
          </div>

          {/* Invitation Details Card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3b82f6]/10 text-[#3b82f6] flex items-center justify-center">
                <Building2 size={20} />
              </div>
              <div>
                <div className="text-xs text-[#94a3b8] uppercase tracking-wider font-bold mb-0.5">Organization</div>
                <div className="text-sm font-bold text-white">{inviteData.orgName}</div>
              </div>
            </div>
            
            <div className="h-px bg-white/10 w-full" />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <UserCircle size={18} className="text-[#94a3b8] mt-0.5" />
                <div>
                  <div className="text-[10px] text-[#94a3b8] uppercase tracking-wider font-bold mb-0.5">Assigned Role</div>
                  <div className="text-xs font-bold text-white">{inviteData.role}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles size={18} className="text-[#94a3b8] mt-0.5" />
                <div>
                  <div className="text-[10px] text-[#94a3b8] uppercase tracking-wider font-bold mb-0.5">Initial Project</div>
                  <div className="text-xs font-bold text-white">{inviteData.projectName}</div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleAccept} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Set Password for {inviteData.email}</label>
              <div className="relative">
                <KeyRound size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]" />
                <input
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-[#475569] focus:outline-none focus:border-[#14b8a6] focus:ring-1 focus:ring-[#14b8a6] transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(20,184,166,0.2)] hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? 'Accepting...' : 'Accept & Create Account'} <ArrowRight size={16} className={isLoading ? 'hidden' : ''} />
            </button>
            
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-transparent text-[#64748b]" style={{ background: '#0f172a' }}>Or continue with SSO</span>
              </div>
            </div>

            <button type="button" className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium text-white">
              <svg viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                <path d="M1 1h22v22H1z" fill="none"/>
              </svg>
              Google
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
