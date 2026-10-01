import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    setIsLoading(true);

    // Mock API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050B14] p-6 text-white selection:bg-[#14b8a6] selection:text-black relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] bg-[#14b8a6]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-[#8b5cf6]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#14b8a6] to-[#0d9488] flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.3)]">
            <Sparkles size={24} className="text-white" />
          </div>
        </div>

        <div className="bg-[#0f172a]/50 p-8 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl">
          
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 text-xs font-medium text-[#94a3b8] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={14} /> Back to Login
          </button>

          {!isSubmitted ? (
            <>
              <h2 className="text-2xl font-black text-white mb-2">Reset Password</h2>
              <p className="text-sm text-[#94a3b8] mb-6">Enter your work email address and we'll send you instructions to reset your password.</p>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                    {error}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#475569] focus:outline-none focus:border-[#14b8a6] focus:ring-1 focus:ring-[#14b8a6] transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[#14b8a6] to-[#0d9488] hover:from-[#0d9488] hover:to-[#0f766e] text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(20,184,166,0.2)] hover:shadow-[0_0_25px_rgba(20,184,166,0.4)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? 'Sending...' : 'Send Reset Instructions'}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/20 flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-[#22c55e]" />
                </div>
              </div>
              <h2 className="text-xl font-black text-white mb-2">Check your email</h2>
              <p className="text-sm text-[#94a3b8] mb-6">
                We've sent password reset instructions to <span className="text-white font-medium">{email}</span>.
              </p>
              <button
                onClick={() => navigate('/login')}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl transition-all"
              >
                Return to Login
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
