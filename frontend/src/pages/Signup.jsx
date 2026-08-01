import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Lock, Mail, User, Shield, Briefcase, Code } from 'lucide-react';
import { motion } from 'framer-motion';

const Signup = () => {
  const { signup, loading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'participant',
    skills: '',
    github: '',
    bio: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signup(formData);
    if (res?.success) {
      navigate('/dashboard/' + (res.user.role === 'participant' ? 'candidate' : res.user.role));
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 cyber-grid-bg">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-lg w-full"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white text-black font-black text-xl rounded font-mono shadow-[0_0_25px_rgba(255,255,255,0.3)] mb-4">
            R
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-wide font-mono uppercase">
            PLATFORM SECURITY SIGNUP
          </h1>
          <p className="text-xs text-cyber-muted font-mono tracking-widest uppercase mt-1.5">
            JOIN CODEMANTHAN GLOBAL SCREENING NETWORK
          </p>
        </div>

        <div className="bg-black/90 border-2 border-white rounded-lg p-8 shadow-2xl relative">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider mb-1.5">
                  FULL NAME
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-cyber-muted" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Rivera"
                    className="w-full bg-[#121216] border border-cyber-border rounded px-10 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider mb-1.5">
                  EMAIL ADDRESS
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-cyber-muted" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-[#121216] border border-cyber-border rounded px-10 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider mb-1.5">
                  PASSWORD
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-cyber-muted" />
                  <input
                    type="password"
                    name="password"
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    className="w-full bg-[#121216] border border-cyber-border rounded px-10 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider mb-1.5">
                  ROLE ASSIGNMENT
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-[#121216] border border-cyber-border rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors font-mono"
                >
                  <option value="participant">Participant / Candidate</option>
                  <option value="organizer">Event Organizer</option>
                  <option value="judge">Proctor / Judge</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider mb-1.5">
                SKILLS / TECH STACK (Comma separated)
              </label>
              <div className="relative">
                <Code className="absolute left-3.5 top-3 w-4 h-4 text-cyber-muted" />
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="React, Node.js, Python, Solidity"
                  className="w-full bg-[#121216] border border-cyber-border rounded px-10 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-cyber-muted uppercase tracking-wider mb-1.5">
                GITHUB URL (Optional)
              </label>
              <input
                type="url"
                name="github"
                value={formData.github}
                onChange={handleChange}
                placeholder="https://github.com/username"
                className="w-full bg-[#121216] border border-cyber-border rounded px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black hover:bg-cyber-primary font-mono font-extrabold text-sm uppercase py-3 rounded shadow-lg transition-all flex items-center justify-center gap-2 mt-4"
            >
              {loading ? 'INITIALIZING CREDENTIALS...' : 'CREATE ACCOUNT & ACCESS LOBBY →'}
            </button>
          </form>

          <div className="text-center mt-6 pt-4 border-t border-cyber-border/40">
            <p className="text-[11px] font-mono text-cyber-muted uppercase">
              ALREADY REGISTERED IN CODEMANTHAN?
            </p>
            <Link to="/login" className="block text-xs font-mono font-bold text-white hover:text-cyber-primary uppercase mt-1">
              SIGN IN TO CREDENTIALS GATE
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
