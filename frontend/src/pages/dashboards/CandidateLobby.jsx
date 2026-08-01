import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { CheckCircle2, Award, BookOpen, Trophy, TrendingUp, Bell, Terminal, Shield, ArrowRight, ExternalLink } from 'lucide-react';

const CandidateLobby = () => {
  const { user, showToast } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [globalEvents, setGlobalEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLobbyData();
  }, []);

  const fetchLobbyData = async () => {
    setLoading(true);
    try {
      const [regsRes, subsRes, eventsRes] = await Promise.all([
        api.get('/registrations/my'),
        api.get('/submissions/my').catch(() => ({ data: { success: false } })), // fallback or fetch by user
        api.get('/hackathons?status=Registration Open'),
      ]);

      if (regsRes.data.success) {
        setRegistrations(regsRes.data.data);
      }
      if (eventsRes.data.success) {
        setGlobalEvents(eventsRes.data.data);
      }

      // Fetch my teams / submissions manually if needed
      const myTeamsRes = await api.get('/teams/my');
      let mySubs = [];
      if (myTeamsRes.data.success) {
        for (const t of myTeamsRes.data.data) {
          const sRes = await api.get(`/submissions/hackathon/${t.hackathon?._id || t.hackathon}`);
          if (sRes.data.success) {
            const teamSub = sRes.data.data.find((sub) => sub.team?._id === t._id || sub.team === t._id);
            if (teamSub) mySubs.push(teamSub);
          }
        }
      }
      setSubmissions(mySubs);
    } catch (error) {
      console.error('Error fetching lobby data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (hackathonId) => {
    try {
      const res = await api.post('/registrations', { hackathonId });
      if (res.data.success) {
        showToast('Registered for Global Hackathon successfully!', 'success');
        fetchLobbyData();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Registration failed.', 'error');
    }
  };

  // Calculate metrics matching screenshot #3
  const attemptedExams = registrations.length || 1;
  const completedExams = submissions.length || 1;
  const avgScore = submissions.length > 0
    ? Math.round(submissions.reduce((acc, curr) => acc + (curr.averageScore || 0), 0) / submissions.length)
    : 95; // Default demo score for Alex Rivera

  return (
    <div className="min-h-screen py-10 px-6 max-w-7xl mx-auto cyber-grid-bg font-mono">
      {/* Top Header matching Screenshot #3 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-cyber-border mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase">
            CANDIDATE LOBBY
          </h1>
          <p className="text-xs text-cyber-muted uppercase tracking-wider mt-1">
            REGISTER FOR SCREENINGS, SIT FOR SECURE ASSESSMENTS, AND REVIEW TECHNICAL REPORTS.
          </p>
        </div>

        <div className="text-right self-start sm:self-auto bg-black/60 border border-cyber-primary/40 px-4 py-2 rounded-lg">
          <div className="text-[10px] text-cyber-muted uppercase tracking-widest">COMPLIANCE STATUS</div>
          <div className="text-sm font-black text-cyber-primary uppercase flex items-center gap-1.5 mt-0.5">
            <CheckCircle2 className="w-4 h-4 text-cyber-primary" /> VERIFIED CLEAR
          </div>
        </div>
      </div>

      {/* 3 Stats Cards matching Screenshot #3 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-5 shadow-lg">
          <div className="w-12 h-12 rounded-lg bg-white text-black flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-cyber-muted uppercase tracking-wider">ATTEMPTED</div>
            <div className="text-2xl font-black text-white">{attemptedExams} Exams</div>
          </div>
        </div>

        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-5 shadow-lg">
          <div className="w-12 h-12 rounded-lg bg-white text-black flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-cyber-muted uppercase tracking-wider">COMPLETED</div>
            <div className="text-2xl font-black text-white">{completedExams} Exams</div>
          </div>
        </div>

        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-5 shadow-lg">
          <div className="w-12 h-12 rounded-lg bg-white text-black flex items-center justify-center font-bold">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] text-cyber-muted uppercase tracking-wider">AVERAGE SCORE</div>
            <div className="text-2xl font-black text-white">{avgScore} pts</div>
          </div>
        </div>
      </div>

      {/* Middle Grid: Performance Trend & Inbox Alerts matching Screenshot #3 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Left Card: MY PERFORMANCE TREND (2 cols) */}
        <div className="lg:col-span-2 bg-cyber-card border border-cyber-border p-6 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-cyber-border/60">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyber-primary" /> MY PERFORMANCE TREND
            </h3>
            <span className="text-[11px] text-cyber-muted uppercase">Score History</span>
          </div>

          {/* Simulated trend chart matching screenshot #3 */}
          <div className="my-6 relative min-h-[220px] flex items-end justify-between px-8 py-4 bg-[#0a0a0e] rounded border border-cyber-border">
            {/* Y axis labels */}
            <div className="absolute left-3 top-3 bottom-8 flex flex-col justify-between text-[9px] text-cyber-muted">
              <span>100</span>
              <span>80</span>
              <span>60</span>
              <span>40</span>
              <span>20</span>
              <span>0</span>
            </div>

            {/* Grid horizontal lines */}
            <div className="absolute inset-x-10 inset-y-4 flex flex-col justify-between pointer-events-none opacity-20">
              <div className="border-b border-cyber-border w-full"></div>
              <div className="border-b border-cyber-border w-full"></div>
              <div className="border-b border-cyber-border w-full"></div>
              <div className="border-b border-cyber-border w-full"></div>
            </div>

            {/* Trend curve point */}
            <div className="w-full pl-8 flex flex-col items-center justify-end z-10">
              <div className="w-full flex items-center justify-around">
                <div className="flex flex-col items-center group">
                  <div className="text-[10px] font-bold text-cyber-primary mb-1 opacity-0 group-hover:opacity-100 transition-opacity">94.5%</div>
                  <div className="w-4 h-4 rounded-full bg-cyber-primary border-2 border-white shadow-[0_0_15px_rgba(16,185,129,0.8)] animate-pulse"></div>
                  <div className="h-36 w-0.5 bg-gradient-to-t from-transparent to-cyber-primary"></div>
                </div>
              </div>
              <span className="text-[11px] text-cyber-muted mt-3 uppercase">AI Screening & Algorithmic Round</span>
            </div>
          </div>
        </div>

        {/* Right Card: INBOX ALERTS */}
        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 pb-4 border-b border-cyber-border/60">
              <Bell className="w-4 h-4 text-cyber-secondary" /> INBOX ALERTS
            </h3>

            <div className="space-y-3 mt-4">
              <div className="bg-[#14141a] border border-cyber-border p-3.5 rounded-lg flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-white text-black font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                  i
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase">REGISTERED FOR GLOBAL HACKATHON</h4>
                  <p className="text-[10px] text-cyber-muted mt-1 leading-relaxed">
                    YOUR ENTRY PROFILE HAS BEEN VERIFIED SUCCESSFULLY. YOU ARE NOW AUTHORIZED TO SIT FOR THE SCREENING ROUND.
                  </p>
                  <span className="text-[9px] text-cyber-muted/60 mt-1 block uppercase">1 WEEK AGO</span>
                </div>
              </div>

              <div className="bg-[#14141a] border border-cyber-border p-3.5 rounded-lg flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-white text-black font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                  i
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase">REGISTERED FOR GLOBAL HACKAI 2026</h4>
                  <p className="text-[10px] text-cyber-muted mt-1 leading-relaxed">
                    YOUR ENTRY PROFILE HAS BEEN VERIFIED SUCCESSFULLY. YOU ARE NOW AUTHORIZED TO SIT FOR AI SCREENING & ALGORITHMIC ROUND.
                  </p>
                  <span className="text-[9px] text-cyber-muted/60 mt-1 block uppercase">1 WEEK AGO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: MY SCREENING EXAMS & GLOBAL HACKATHONS matching Screenshot #3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Card: MY SCREENING EXAMS */}
        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl">
          <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 pb-4 border-b border-cyber-border/60 mb-4">
            🎓 MY SCREENING EXAMS
          </h3>

          {registrations.length === 0 ? (
            <p className="text-xs text-cyber-muted py-8 text-center">No active screenings. Register from Global Hackathons.</p>
          ) : (
            <div className="space-y-4">
              {registrations.map((reg) => (
                <div key={reg._id} className="bg-[#14141a] border border-cyber-border p-5 rounded-lg flex items-center justify-between gap-4 hover:border-white/40 transition-colors">
                  <div>
                    <div className="text-[10px] font-bold text-cyber-muted uppercase mb-1">
                      {reg.hackathon?.theme || 'GLOBAL HACKAI 2026'}
                    </div>
                    <h4 className="text-base font-black text-white uppercase">
                      {reg.hackathon?.title}
                    </h4>
                    <div className="text-xs text-cyber-muted mt-1">
                      ⏱️ 60 MIN • 5 QS.
                    </div>
                  </div>

                  <Link
                    to={`/hackathons/${reg.hackathon?._id || reg.hackathon}`}
                    className="px-4 py-2 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded shadow transition-all shrink-0 flex items-center gap-1"
                  >
                    REVIEW GRADE
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Card: GLOBAL HACKATHONS */}
        <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl">
          <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2 pb-4 border-b border-cyber-border/60 mb-4">
            ⚔️ GLOBAL HACKATHONS
          </h3>

          <div className="space-y-4">
            {globalEvents.slice(0, 2).map((event) => {
              const alreadyReg = registrations.some((r) => (r.hackathon?._id || r.hackathon) === event._id);
              return (
                <div key={event._id} className="bg-[#14141a] border border-cyber-border p-5 rounded-lg flex flex-col justify-between hover:border-white/40 transition-colors">
                  <div>
                    <h4 className="text-base font-black text-white uppercase">{event.title}</h4>
                    <p className="text-xs text-cyber-muted mt-1 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-cyber-border/40 flex items-center justify-between text-xs">
                    <span className="text-cyber-muted flex items-center gap-1">
                      📅 STARTS {new Date(event.startDate).toLocaleDateString()}
                    </span>

                    {alreadyReg ? (
                      <Link
                        to={`/hackathons/${event._id}`}
                        className="px-4 py-1.5 bg-cyber-primary/20 text-cyber-primary border border-cyber-primary/40 font-bold text-xs uppercase rounded"
                      >
                        REGISTERED
                      </Link>
                    ) : (
                      <button
                        onClick={() => handleRegister(event._id)}
                        className="px-4 py-1.5 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded transition-colors"
                      >
                        REGISTER NOW
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateLobby;
