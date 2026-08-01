import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Lock, Mail, Eye, EyeOff, Shield, User, Users, Terminal, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const { login, demoLogin, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(email, password);
    if (res?.success) {
      navigate('/dashboard/' + (res.user.role === 'participant' ? 'candidate' : res.user.role));
    }
  };

  const handleDemo = async (role) => {
    const res = await demoLogin(role);
    if (res?.success) {
      navigate('/dashboard/' + (res.user.role === 'participant' ? 'candidate' : res.user.role));
    }
  };

  const handleGoogleSim = async () => {
    // Simulate instant login as Alex Rivera (Candidate) via Google OAuth
    const res = await login('candidate@codemanthan.com', 'password123');
    if (res?.success) {
      navigate('/dashboard/candidate');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 cyber-grid-bg">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full"
      >
        {/* Header Badge & Titles matching screenshot #2 */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white text-black font-black text-xl rounded font-mono shadow-[0_0_25px_rgba(255,255,255,0.3)] mb-4">
            L
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-wide font-mono uppercase">
            PLATFORM SECURITY LOGIN
          </h1>
          <p className="text-xs text-cyber-muted font-mono tracking-widest uppercase mt-1.5">
            CODEMANTHAN SCREENING CREDENTIALS GATES
          </p>
        </div>

        {/* Form Box with prominent white border like screenshot #2 */}
        <div className="bg-black/90 border-2 border-white rounded-lg p-8 shadow-2xl relative">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider mb-2">
                REGISTERED EMAIL ADDRESS
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-cyber-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#121216] border border-cyber-border rounded px-10 py-2.5 text-sm text-white placeholder-cyber-muted focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider">
                  PASSWORD
                </label>
                <a href="#forgot" className="text-[11px] font-mono text-white hover:underline uppercase">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-cyber-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#121216] border border-cyber-border rounded px-10 py-2.5 text-sm text-white placeholder-cyber-muted focus:outline-none focus:border-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-cyber-muted hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black hover:bg-cyber-primary font-mono font-extrabold text-sm uppercase py-3 rounded shadow-lg transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? 'VERIFYING GATES...' : 'VERIFY CREDENTIALS →'}
            </button>
          </form>

          <div className="text-center mt-6 pt-4 border-t border-cyber-border/40">
            <p className="text-[11px] font-mono text-cyber-muted uppercase">
              NEW TO CODEMANTHAN?
            </p>
            <Link to="/signup" className="block text-xs font-mono font-bold text-white hover:text-cyber-primary uppercase mt-1">
              CREATE AN ACCOUNT
            </Link>
          </div>

          {/* SANDBOX HUB - INSTANT DEMO LOGINS */}
          <div className="mt-8 text-center">
            <span className="px-3 py-1 text-[10px] font-mono uppercase bg-[#121216] text-cyber-muted rounded-full border border-cyber-border">
              SANDBOX HUB • INSTANT DEMO LOGINS
            </span>
            <div className="grid grid-cols-3 gap-2.5 mt-3">
              <button
                type="button"
                onClick={() => handleDemo('participant')}
                className="flex flex-col items-center justify-center p-2.5 bg-[#14141a] border border-cyber-border hover:border-white rounded transition-all group"
              >
                <User className="w-4 h-4 text-cyber-muted group-hover:text-cyber-primary mb-1" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">CANDIDATE</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemo('organizer')}
                className="flex flex-col items-center justify-center p-2.5 bg-[#14141a] border border-cyber-border hover:border-white rounded transition-all group"
              >
                <Users className="w-4 h-4 text-cyber-muted group-hover:text-cyber-secondary mb-1" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">ORGANIZER</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemo('judge')}
                className="flex flex-col items-center justify-center p-2.5 bg-[#14141a] border border-cyber-border hover:border-white rounded transition-all group"
              >
                <Shield className="w-4 h-4 text-cyber-muted group-hover:text-purple-400 mb-1" />
                <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">PROCTOR</span>
              </button>
            </div>
            <div className="mt-2">
              <button
                type="button"
                onClick={() => handleDemo('admin')}
                className="w-full py-1.5 bg-[#14141a]/60 border border-cyber-border hover:border-red-500/50 rounded text-[10px] font-mono font-bold text-cyber-muted hover:text-red-400 uppercase tracking-wider transition-all"
              >
                ⚡ ADMIN GATEKEEPER DEMO
              </button>
            </div>
          </div>

          {/* SOCIAL ACCOUNTS */}
          <div className="mt-6 pt-4 border-t border-cyber-border/40 text-center">
            <p className="text-[10px] font-mono text-cyber-muted uppercase mb-3">
              SOCIAL ACCOUNTS
            </p>
            <button
              type="button"
              onClick={handleGoogleSim}
              className="w-full bg-[#16161c] hover:bg-[#202028] border border-cyber-border text-white py-2.5 rounded text-xs font-mono font-bold uppercase flex items-center justify-center gap-2.5 transition-all"
            >
              <span className="w-4 h-4 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-[10px]">G</span>
              SIGN IN WITH GOOGLE ACCOUNTS
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
