import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Terminal, Calendar, Award, Shield, Users, CheckCircle2, AlertCircle, Code, ArrowLeft, Trophy, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const HackathonDetail = () => {
  const { id } = useParams();
  const { user, isAuthenticated, showToast } = useAuth();
  const navigate = useNavigate();
  const [hackathon, setHackathon] = useState(null);
  const [teams, setTeams] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'rules' | 'rubrics' | 'teams' | 'submissions'
  const [isRegistered, setIsRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    fetchHackathonDetails();
  }, [id]);

  const fetchHackathonDetails = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/hackathons/${id}`);
      if (res.data.success) {
        setHackathon(res.data.data);
      }

      // Fetch teams and submissions
      const [teamsRes, subsRes] = await Promise.all([
        api.get(`/teams/hackathon/${id}`),
        api.get(`/submissions/hackathon/${id}`),
      ]);

      if (teamsRes.data.success) setTeams(teamsRes.data.data);
      if (subsRes.data.success) setSubmissions(subsRes.data.data);

      // Check if logged in user is registered
      if (isAuthenticated && user) {
        try {
          const myRegs = await api.get('/registrations/my');
          if (myRegs.data.success) {
            const regExists = myRegs.data.data.some((r) => r.hackathon._id === id || r.hackathon === id);
            setIsRegistered(regExists);
          }
        } catch (e) {
          console.error(e);
        }
      }
    } catch (error) {
      console.error('Error loading event details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!isAuthenticated) {
      showToast('Please sign in to register for this event.', 'error');
      navigate('/login');
      return;
    }
    setRegistering(true);
    try {
      const res = await api.post('/registrations', { hackathonId: id });
      if (res.data.success) {
        setIsRegistered(true);
        showToast('Registered successfully! Sandbox access enabled.', 'success');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Registration failed.', 'error');
    } finally {
      setRegistering(false);
    }
  };

  if (loading || !hackathon) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-cyber-muted text-sm animate-pulse">
        ⚡ LOADING HACKATHON SANDBOX GATES...
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-6 max-w-7xl mx-auto cyber-grid-bg">
      <Link
        to="/hackathons"
        className="inline-flex items-center gap-2 text-xs font-mono text-cyber-muted hover:text-white mb-6 uppercase transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> BACK TO EVENTS REGISTRY
      </Link>

      {/* Hero Banner Header */}
      <div className="bg-cyber-card border-2 border-white/80 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 text-xs font-mono font-black uppercase rounded bg-cyber-primary text-black">
                {hackathon.status}
              </span>
              <span className="text-xs font-mono text-cyber-muted uppercase bg-[#14141a] px-2.5 py-1 rounded border border-cyber-border">
                {hackathon.mode} • {hackathon.venue}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-mono uppercase">
              {hackathon.title}
            </h1>
            <p className="text-sm font-mono text-cyber-secondary mt-2 uppercase">
              THEME: {hackathon.theme}
            </p>
          </div>

          {/* Action CTA Box */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 font-mono">
            {isRegistered ? (
              <div className="bg-cyber-primary/20 border border-cyber-primary px-6 py-3 rounded text-center">
                <div className="text-xs font-bold text-cyber-primary uppercase flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> VERIFIED REGISTERED
                </div>
                <div className="text-[10px] text-cyber-muted mt-0.5 uppercase">SANDBOX LOBBY AUTHORIZED</div>
              </div>
            ) : (
              <button
                onClick={handleRegister}
                disabled={registering || hackathon.status === 'Registration Closed' || hackathon.status === 'Completed'}
                className="px-8 py-4 bg-white text-black hover:bg-cyber-primary font-black text-sm uppercase tracking-wider rounded shadow-2xl transition-all disabled:opacity-50"
              >
                {registering ? 'AUTHORIZING GATES...' : 'REGISTER FOR SCREENING →'}
              </button>
            )}

            <div className="flex items-center gap-2">
              <Link
                to="/teams"
                className="flex-1 text-center px-4 py-2 bg-[#14141a] border border-cyber-border hover:border-white text-white text-xs font-bold uppercase rounded transition-colors"
              >
                FORM TEAM ({hackathon.maxTeamSize} MAX)
              </Link>
              <Link
                to="/submissions/new"
                state={{ hackathonId: id }}
                className="flex-1 text-center px-4 py-2 bg-[#14141a] border border-cyber-border hover:border-cyber-primary text-cyber-primary text-xs font-bold uppercase rounded transition-colors"
              >
                SUBMIT PROJECT
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-cyber-border font-mono text-xs">
          <div>
            <span className="text-cyber-muted uppercase text-[10px]">PRIZE POOL</span>
            <div className="text-white font-bold text-sm mt-0.5">{hackathon.prizePool}</div>
          </div>
          <div>
            <span className="text-cyber-muted uppercase text-[10px]">STARTS</span>
            <div className="text-white font-bold text-sm mt-0.5">{new Date(hackathon.startDate).toLocaleDateString()}</div>
          </div>
          <div>
            <span className="text-cyber-muted uppercase text-[10px]">DEADLINE</span>
            <div className="text-white font-bold text-sm mt-0.5">{new Date(hackathon.registrationDeadline).toLocaleDateString()}</div>
          </div>
          <div>
            <span className="text-cyber-muted uppercase text-[10px]">ORGANIZER</span>
            <div className="text-white font-bold text-sm mt-0.5">{hackathon.organizer?.name || 'CodeManthan Staff'}</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-cyber-border mb-8 font-mono overflow-x-auto">
        {[
          { id: 'overview', label: 'OVERVIEW & PROTOCOL' },
          { id: 'rules', label: 'SANDBOX RULES' },
          { id: 'rubrics', label: `JUDGING RUBRICS (${hackathon.judgingCriteria?.length || 0})` },
          { id: 'teams', label: `REGISTERED TEAMS (${teams.length})` },
          { id: 'submissions', label: `PROJECT SUBMISSIONS (${submissions.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition-all ${
              activeTab === tab.id
                ? 'border-white text-white bg-white/5'
                : 'border-transparent text-cyber-muted hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="font-mono">
        {activeTab === 'overview' && (
          <div className="bg-cyber-card border border-cyber-border p-8 rounded-xl space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">EVENT DESCRIPTION & OBJECTIVES</h3>
            <p className="text-sm text-cyber-muted leading-relaxed whitespace-pre-wrap">{hackathon.description}</p>
            <div className="bg-[#121216] p-4 rounded border border-cyber-border text-xs">
              <span className="text-cyber-primary font-bold uppercase">⚡ AUDITING PROTOCOL: </span>
              <span className="text-cyber-muted">
                All participant solutions are verified using Monaco Snapshot audits. Tab-switching infractions are automatically reported to Proctors in real time.
              </span>
            </div>
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="bg-cyber-card border border-cyber-border p-8 rounded-xl space-y-4">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">OFFICIAL EVENT RULES</h3>
            <ul className="space-y-3 text-sm text-cyber-muted">
              {hackathon.rules?.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-cyber-primary font-bold">[{idx + 1}]</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'rubrics' && (
          <div className="bg-cyber-card border border-cyber-border p-8 rounded-xl space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">JUDGING RUBRIC CRITERIA</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {hackathon.judgingCriteria?.map((crit, idx) => (
                <div key={idx} className="bg-[#14141a] p-5 rounded border border-cyber-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-white uppercase">{crit.name}</span>
                    <span className="text-xs font-bold text-cyber-primary bg-cyber-primary/10 px-2.5 py-0.5 rounded border border-cyber-primary/30">
                      {crit.weight} MARKS
                    </span>
                  </div>
                  <p className="text-xs text-cyber-muted leading-relaxed">{crit.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'teams' && (
          <div className="bg-cyber-card border border-cyber-border p-8 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">REGISTERED TEAMS</h3>
              <Link
                to="/teams"
                className="px-4 py-1.5 bg-white text-black text-xs font-bold uppercase rounded hover:bg-cyber-primary transition-colors"
              >
                + CREATE OR JOIN TEAM
              </Link>
            </div>
            {teams.length === 0 ? (
              <p className="text-xs text-cyber-muted">No teams have registered yet for this event.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {teams.map((t) => (
                  <div key={t._id} className="bg-[#14141a] p-4 rounded border border-cyber-border flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase">{t.name}</h4>
                      <p className="text-[11px] text-cyber-muted mt-1 uppercase">LEADER: {t.leader?.name}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-cyber-border/40 flex items-center justify-between text-xs">
                      <span className="text-cyber-muted">MEMBERS: {t.members?.length} / {hackathon.maxTeamSize}</span>
                      <span className="text-cyber-primary font-bold">CODE: {t.inviteCode}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="bg-cyber-card border border-cyber-border p-8 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">SUBMITTED AUDITING PROJECTS</h3>
              <Link
                to="/submissions/new"
                state={{ hackathonId: id }}
                className="px-4 py-1.5 bg-cyber-primary text-black text-xs font-bold uppercase rounded hover:bg-white transition-colors"
              >
                + SUBMIT YOUR PROJECT
              </Link>
            </div>
            {submissions.length === 0 ? (
              <p className="text-xs text-cyber-muted">No project submissions recorded yet.</p>
            ) : (
              <div className="space-y-4">
                {submissions.map((sub) => (
                  <div key={sub._id} className="bg-[#14141a] border border-cyber-border p-5 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                          sub.status === 'Approved' ? 'bg-cyber-primary/20 text-cyber-primary' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {sub.status}
                        </span>
                        <span className="text-xs text-cyber-muted uppercase">TEAM: {sub.team?.name}</span>
                      </div>
                      <h4 className="text-base font-bold text-white uppercase">{sub.projectName}</h4>
                      <p className="text-xs text-cyber-muted line-clamp-1 mt-1">{sub.solution}</p>
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-center">
                      <div className="text-right mr-2 hidden sm:block">
                        <div className="text-[10px] text-cyber-muted uppercase">JUDGE SCORE</div>
                        <div className="text-lg font-black text-cyber-primary">{sub.averageScore || 0} / 100</div>
                      </div>
                      <a
                        href={sub.githubRepo}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-[#1e1e26] text-white text-xs font-bold uppercase rounded hover:bg-white hover:text-black transition-colors"
                      >
                        GITHUB
                      </a>
                      {sub.liveDemoUrl && (
                        <a
                          href={sub.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 bg-cyber-secondary/20 text-cyber-secondary text-xs font-bold uppercase rounded hover:bg-cyber-secondary hover:text-black transition-colors"
                        >
                          DEMO
                        </a>
                      )}
                      {(user?.role === 'judge' || user?.role === 'admin' || user?.role === 'organizer') && (
                        <Link
                          to={`/dashboard/judge?submissionId=${sub._id}`}
                          className="px-4 py-1.5 bg-white text-black text-xs font-bold uppercase rounded hover:bg-cyber-primary transition-colors"
                        >
                          GRADE →
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HackathonDetail;
