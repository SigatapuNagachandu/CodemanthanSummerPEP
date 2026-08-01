import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Terminal, Code, ExternalLink, Shield, CheckCircle2, ArrowLeft } from 'lucide-react';

const SubmissionForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, showToast } = useAuth();
  const [myTeams, setMyTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    hackathonId: location.state?.hackathonId || '',
    teamId: location.state?.teamId || '',
    projectName: '',
    problemStatement: '',
    solution: '',
    techStack: '',
    githubRepo: '',
    liveDemoUrl: '',
    videoUrl: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      showToast('Please sign in to submit a project.', 'error');
      navigate('/login');
      return;
    }
    fetchMyTeams();
  }, []);

  const fetchMyTeams = async () => {
    setLoading(true);
    try {
      const res = await api.get('/teams/my');
      if (res.data.success) {
        setMyTeams(res.data.data);
        if (res.data.data.length > 0 && !formData.teamId) {
          const firstTeam = res.data.data[0];
          setFormData((prev) => ({
            ...prev,
            teamId: firstTeam._id,
            hackathonId: firstTeam.hackathon?._id || firstTeam.hackathon,
          }));
        }
      }
    } catch (error) {
      console.error('Error fetching user teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTeamChange = (e) => {
    const selectedTeamId = e.target.value;
    const foundTeam = myTeams.find((t) => t._id === selectedTeamId);
    setFormData({
      ...formData,
      teamId: selectedTeamId,
      hackathonId: foundTeam ? (foundTeam.hackathon?._id || foundTeam.hackathon) : formData.hackathonId,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.teamId || !formData.hackathonId) {
      showToast('Please select a valid registered team.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        hackathonId: formData.hackathonId,
        teamId: formData.teamId,
        projectName: formData.projectName,
        problemStatement: formData.problemStatement,
        solution: formData.solution,
        techStack: formData.techStack.split(',').map((s) => s.trim()).filter(Boolean),
        githubRepo: formData.githubRepo,
        liveDemoUrl: formData.liveDemoUrl,
        videoUrl: formData.videoUrl,
      };

      const res = await api.post('/submissions', payload);
      if (res.data.success) {
        showToast(`Project "${formData.projectName}" submitted! AI Proctor Sandbox Audit initiated.`, 'success');
        navigate('/dashboard/candidate');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Submission failed.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-cyber-muted text-sm animate-pulse">
        ⚡ VERIFYING SQUAD CREDENTIALS...
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-6 max-w-4xl mx-auto cyber-grid-bg font-mono">
      <Link
        to="/dashboard/candidate"
        className="inline-flex items-center gap-2 text-xs text-cyber-muted hover:text-white mb-6 uppercase transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> BACK TO CANDIDATE LOBBY
      </Link>

      <div className="bg-cyber-card border-2 border-white rounded-2xl p-8 shadow-2xl relative">
        <div className="pb-6 border-b border-cyber-border mb-6">
          <span className="text-[10px] text-cyber-primary font-bold bg-cyber-primary/10 px-2.5 py-1 rounded border border-cyber-primary/30 uppercase">
            AUDITED SUBMISSION GATE
          </span>
          <h1 className="text-3xl font-extrabold text-white tracking-wide uppercase mt-2">
            SUBMIT PROJECT FOR EVALUATION
          </h1>
          <p className="text-xs text-cyber-muted uppercase mt-1">
            ALL SUBMISSIONS UNDERGO AUTOMATED MONACO COMPILATION & AI TRUST AUDITS BEFORE JUDGING.
          </p>
        </div>

        {myTeams.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <Shield className="w-12 h-12 text-yellow-400 mx-auto" />
            <h3 className="text-base font-bold text-white uppercase">YOU MUST FORM OR JOIN A TEAM FIRST</h3>
            <p className="text-xs text-cyber-muted max-w-md mx-auto">
              CodeManthan requires all submissions to be linked to a registered team squad. Please form a team or join via invite code.
            </p>
            <Link
              to="/teams"
              className="inline-block px-6 py-3 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded shadow"
            >
              GO TO TEAMS & SQUADS →
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-xs">
            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">SELECT YOUR SQUAD / TEAM</label>
              <select
                required
                value={formData.teamId}
                onChange={handleTeamChange}
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white focus:border-white outline-none font-mono"
              >
                {myTeams.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.name} — ({t.hackathon?.title || 'Hackathon Project'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">PROJECT / SOLUTION TITLE</label>
              <input
                type="text"
                required
                value={formData.projectName}
                onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                placeholder="e.g. NeuroAudit AI, CodeGuard Sandbox, DeFi Pulse"
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
              />
            </div>

            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">PROBLEM STATEMENT Addressed</label>
              <textarea
                rows={2}
                required
                value={formData.problemStatement}
                onChange={(e) => setFormData({ ...formData, problemStatement: e.target.value })}
                placeholder="Briefly explain the target problem statement or screening question..."
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
              />
            </div>

            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">DETAILED SOLUTION & ARCHITECTURE</label>
              <textarea
                rows={4}
                required
                value={formData.solution}
                onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                placeholder="Detail your algorithmic design, system architecture, security patterns, and core features..."
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
              />
            </div>

            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">TECH STACK (Comma separated)</label>
              <input
                type="text"
                required
                value={formData.techStack}
                onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                placeholder="React, Node.js, MongoDB, Python, Express"
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-cyber-muted uppercase font-bold mb-2">GITHUB REPOSITORY URL *</label>
                <input
                  type="url"
                  required
                  value={formData.githubRepo}
                  onChange={(e) => setFormData({ ...formData, githubRepo: e.target.value })}
                  placeholder="https://github.com/username/project"
                  className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
                />
              </div>

              <div>
                <label className="block text-cyber-muted uppercase font-bold mb-2">LIVE DEMO URL (Optional)</label>
                <input
                  type="url"
                  value={formData.liveDemoUrl}
                  onChange={(e) => setFormData({ ...formData, liveDemoUrl: e.target.value })}
                  placeholder="https://project-demo.vercel.app"
                  className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">VIDEO PITCH / LOOM URL (Optional)</label>
              <input
                type="url"
                value={formData.videoUrl}
                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                placeholder="https://youtu.be/demo"
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
              />
            </div>

            <div className="bg-[#121216] p-4 rounded border border-cyber-border/80 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyber-primary shrink-0" />
              <p className="text-[11px] text-cyber-muted leading-relaxed">
                By clicking Submit, you certify that this project code complies with all proctoring and non-plagiarism rules of CodeManthan.
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-white text-black hover:bg-cyber-primary font-black text-sm uppercase rounded shadow-2xl transition-all"
            >
              {submitting ? 'EXECUTING MONACO SANDBOX COMPILATION...' : 'SUBMIT PROJECT & INITIATE AUDIT →'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SubmissionForm;
