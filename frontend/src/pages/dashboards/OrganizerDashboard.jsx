import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { CheckCircle2, Terminal, Users, Shield, TrendingUp, AlertTriangle, Plus, Eye, Settings, X, Calendar, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OrganizerDashboard = () => {
  const { user, showToast } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    theme: '',
    mode: 'Online',
    venue: 'Remote Global',
    startDate: '',
    endDate: '',
    registrationDeadline: '',
    prizePool: '$10,000 USD',
    maxTeamSize: 4,
  });

  useEffect(() => {
    fetchMyHackathons();
  }, []);

  const fetchMyHackathons = async () => {
    setLoading(true);
    try {
      const res = await api.get('/hackathons/my');
      if (res.data.success) {
        setHackathons(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching organizer hackathons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/hackathons', {
        ...formData,
        judgingCriteria: [
          { name: 'Algorithmic Complexity', weight: 40, description: 'Code efficiency and run-time optimization.' },
          { name: 'Innovation & UI/UX', weight: 35, description: 'Creativity and design execution.' },
          { name: 'Security & Sandbox Integrity', weight: 25, description: 'Adherence to proctoring rules.' },
        ],
      });
      if (res.data.success) {
        showToast('Hackathon created and launched securely!', 'success');
        setIsCreateModalOpen(false);
        fetchMyHackathons();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to create hackathon.', 'error');
    }
  };

  // Metrics matching screenshot #4
  const totalExams = hackathons.length || 2;
  const activeCandidates = 124;
  const complianceRate = '99.4%';

  return (
    <div className="min-h-screen py-10 px-6 max-w-7xl mx-auto cyber-grid-bg font-mono">
      {/* Top Header matching Screenshot #4 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-cyber-border mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase">
            ORGANIZER DASHBOARD
          </h1>
          <p className="text-xs text-cyber-muted uppercase tracking-wider mt-1">
            MONITOR LIVE ASSESSMENTS, AUDIT PROCTORING INTEGRITY, AND CURATE CUSTOM HACKATHON PROTOCOLS.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-5 py-2.5 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded shadow-lg transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> CREATE HACKATHON
          </button>

          <div className="text-right hidden md:block bg-black/60 border border-cyber-primary/40 px-4 py-2 rounded-lg">
            <div className="text-[10px] text-cyber-muted uppercase tracking-widest">PROCTOR ENGINE</div>
            <div className="text-sm font-black text-cyber-primary uppercase flex items-center gap-1.5 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-cyber-primary" /> ACTIVE ENFORCEMENT
            </div>
          </div>
        </div>
      </div>

      {/* 3 Stats Cards matching Screenshot #4 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-5 shadow-lg">
          <div className="w-12 h-12 rounded-lg bg-white text-black flex items-center justify-center font-bold">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-cyber-muted uppercase tracking-wider">TOTAL EXAMS</div>
            <div className="text-2xl font-black text-white">{totalExams} Events</div>
          </div>
        </div>

        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-5 shadow-lg">
          <div className="w-12 h-12 rounded-lg bg-white text-black flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-cyber-muted uppercase tracking-wider">ACTIVE CANDIDATES</div>
            <div className="text-2xl font-black text-white">{activeCandidates} Enrolled</div>
          </div>
        </div>

        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-5 shadow-lg">
          <div className="w-12 h-12 rounded-lg bg-white text-black flex items-center justify-center font-bold">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-cyber-muted uppercase tracking-wider">COMPLIANCE RATE</div>
            <div className="text-2xl font-black text-white">{complianceRate} Verified</div>
          </div>
        </div>
      </div>

      {/* Middle Grid: Activity Curve & Compliance Breakdown matching Screenshot #4 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Card: SCREENING ACTIVITY CURVE */}
        <div className="lg:col-span-2 bg-cyber-card border border-cyber-border p-6 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-cyber-border/60">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyber-secondary" /> SCREENING ACTIVITY CURVE
            </h3>
            <span className="text-[11px] text-cyber-muted uppercase">Live Submissions & Audit Load</span>
          </div>

          <div className="my-6 relative min-h-[220px] flex items-end justify-between px-8 py-4 bg-[#0a0a0e] rounded border border-cyber-border">
            <div className="absolute left-3 top-3 bottom-8 flex flex-col justify-between text-[9px] text-cyber-muted">
              <span>150</span>
              <span>100</span>
              <span>50</span>
              <span>0</span>
            </div>

            <div className="w-full pl-8 flex items-end justify-around h-44 pb-2">
              {[35, 60, 45, 90, 124, 110, 85].map((val, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 group w-1/8">
                  <span className="text-[9px] text-cyber-secondary opacity-0 group-hover:opacity-100 transition-opacity font-bold">{val}</span>
                  <div
                    style={{ height: `${(val / 150) * 100}%` }}
                    className="w-4 sm:w-6 bg-gradient-to-t from-cyber-secondary/20 to-cyber-secondary border-t-2 border-white rounded-t shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all group-hover:bg-cyber-primary"
                  ></div>
                  <span className="text-[9px] text-cyber-muted uppercase">T+{idx}h</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Card: PROCTOR COMPLIANCE BREAKDOWN */}
        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 pb-4 border-b border-cyber-border/60">
              <Shield className="w-4 h-4 text-cyber-primary" /> PROCTOR COMPLIANCE BREAKDOWN
            </h3>

            <div className="space-y-5 mt-6">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyber-primary" /> VERIFIED CLEAR
                  </span>
                  <span className="text-cyber-primary">98.2%</span>
                </div>
                <div className="w-full bg-[#121216] h-2 rounded-full overflow-hidden border border-cyber-border">
                  <div className="bg-cyber-primary h-full w-[98.2%] shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-white flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" /> MINOR ANOMALIES (FLAGGED)
                  </span>
                  <span className="text-yellow-400">1.4%</span>
                </div>
                <div className="w-full bg-[#121216] h-2 rounded-full overflow-hidden border border-cyber-border">
                  <div className="bg-yellow-400 h-full w-[1.4%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-white flex items-center gap-1.5">
                    <X className="w-3.5 h-3.5 text-red-500" /> STRICT DISQUALIFICATIONS
                  </span>
                  <span className="text-red-500">0.4%</span>
                </div>
                <div className="w-full bg-[#121216] h-2 rounded-full overflow-hidden border border-cyber-border">
                  <div className="bg-red-500 h-full w-[0.4%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Card: MY ACTIVE HACKATHONS & SCREENING EXAMS matching Screenshot #4 */}
      <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl">
        <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 pb-4 border-b border-cyber-border/60 mb-6">
          ⚙️ MY ACTIVE HACKATHONS & SCREENING EXAMS
        </h3>

        {hackathons.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xs text-cyber-muted mb-4">You have not created any hackathons yet.</p>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-6 py-2.5 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded"
            >
              + CREATE FIRST HACKATHON
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {hackathons.map((h) => (
              <div
                key={h._id}
                className="bg-[#14141a] border border-cyber-border p-5 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-cyber-primary/20 text-cyber-primary">
                      {h.status}
                    </span>
                    <span className="text-[11px] text-cyber-muted uppercase">MODE: {h.mode}</span>
                  </div>
                  <h4 className="text-base font-black text-white uppercase">{h.title}</h4>
                  <div className="text-xs text-cyber-muted mt-1 flex items-center gap-4">
                    <span>🏆 PRIZE: {h.prizePool}</span>
                    <span>⏱️ DEADLINE: {new Date(h.registrationDeadline).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end md:self-center">
                  <Link
                    to={`/hackathons/${h._id}`}
                    className="px-4 py-2 bg-[#1e1e26] border border-cyber-border hover:border-white text-white font-bold text-xs uppercase rounded transition-colors flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" /> PROTOCOL & RULES
                  </Link>
                  <Link
                    to={`/hackathons/${h._id}`}
                    className="px-4 py-2 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded shadow transition-all flex items-center gap-1.5"
                  >
                    <Settings className="w-3.5 h-3.5" /> MANAGE / SUBMISSIONS
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CREATE HACKATHON MODAL */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#101014] border-2 border-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl font-mono"
            >
              <div className="flex items-center justify-between pb-4 border-b border-cyber-border mb-6">
                <h3 className="text-lg font-black text-white uppercase">⚡ LAUNCH NEW HACKATHON PROTOCOL</h3>
                <button onClick={() => setIsCreateModalOpen(false)} className="text-cyber-muted hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-cyber-muted uppercase mb-1">HACKATHON TITLE</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Global HackAI 2026"
                    className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cyber-muted uppercase mb-1">THEME / DOMAIN</label>
                    <input
                      type="text"
                      required
                      value={formData.theme}
                      onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                      placeholder="e.g. Artificial Intelligence"
                      className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-cyber-muted uppercase mb-1">MODE</label>
                    <select
                      value={formData.mode}
                      onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                      className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                    >
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-cyber-muted uppercase mb-1">DESCRIPTION & OBJECTIVES</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Detail the problem statements and proctoring expectations..."
                    className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-cyber-muted uppercase mb-1">START DATE</label>
                    <input
                      type="date"
                      required
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-cyber-muted uppercase mb-1">END DATE</label>
                    <input
                      type="date"
                      required
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-cyber-muted uppercase mb-1">REG. DEADLINE</label>
                    <input
                      type="date"
                      required
                      value={formData.registrationDeadline}
                      onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
                      className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-cyber-muted uppercase mb-1">PRIZE POOL</label>
                    <input
                      type="text"
                      value={formData.prizePool}
                      onChange={(e) => setFormData({ ...formData, prizePool: e.target.value })}
                      className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-cyber-muted uppercase mb-1">MAX TEAM SIZE</label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={formData.maxTeamSize}
                      onChange={(e) => setFormData({ ...formData, maxTeamSize: Number(e.target.value) })}
                      className="w-full bg-[#16161e] border border-cyber-border rounded px-3 py-2 text-white focus:border-white outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="px-5 py-2.5 bg-[#16161e] text-cyber-muted hover:text-white uppercase font-bold rounded"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-white text-black hover:bg-cyber-primary font-black uppercase rounded shadow-lg transition-all"
                  >
                    LAUNCH HACKATHON →
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrganizerDashboard;
