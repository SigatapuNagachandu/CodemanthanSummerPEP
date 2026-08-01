import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api.js';
import { Trophy, Award, Terminal, Search, ExternalLink, Code, Shield, CheckCircle2 } from 'lucide-react';

const Leaderboard = () => {
  const { hackathonId } = useParams();
  const [hackathons, setHackathons] = useState([]);
  const [selectedHackId, setSelectedHackId] = useState(hackathonId || 'all');
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchLeaderboardData();
  }, [selectedHackId]);

  const fetchLeaderboardData = async () => {
    setLoading(true);
    try {
      const [hacksRes, subsRes] = await Promise.all([
        api.get('/hackathons'),
        selectedHackId === 'all' ? api.get('/submissions') : api.get(`/submissions/hackathon/${selectedHackId}`),
      ]);

      if (hacksRes.data.success) {
        setHackathons(hacksRes.data.data);
      }
      if (subsRes.data.success) {
        // Sort by average score descending
        const sorted = subsRes.data.data.sort((a, b) => (b.averageScore || 0) - (a.averageScore || 0));
        setSubmissions(sorted);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSubs = submissions.filter((s) =>
    s.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.team?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.hackathon?.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const topThree = filteredSubs.slice(0, 3);
  const rest = filteredSubs.slice(3);

  return (
    <div className="min-h-screen py-12 px-6 max-w-7xl mx-auto cyber-grid-bg font-mono">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-cyber-border pb-8">
        <div>
          <span className="text-xs font-mono text-cyber-muted uppercase tracking-widest">VERIFIED AUDIT RANKINGS</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-wide uppercase mt-1">
            GLOBAL LEADERBOARD & SCORES
          </h1>
          <p className="text-xs sm:text-sm text-cyber-muted uppercase mt-2">
            TRANSPARENT RANKINGS CALCULATED FROM AUTOMATED SANDBOX COMPILATION AND VERIFIED JUDGE RUBRICS.
          </p>
        </div>

        {/* Hackathon Selector */}
        <div className="w-full md:w-72">
          <label className="block text-[10px] text-cyber-muted uppercase mb-1 font-bold">FILTER BY HACKATHON</label>
          <select
            value={selectedHackId}
            onChange={(e) => setSelectedHackId(e.target.value)}
            className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-2.5 text-xs text-white focus:border-white outline-none"
          >
            <option value="all">🌐 ALL GLOBAL EVENTS</option>
            {hackathons.map((h) => (
              <option key={h._id} value={h._id}>{h.title}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-cyber-muted animate-pulse text-sm">
          ⚡ COMPILING VERIFIED JUDGING RUBRICS...
        </div>
      ) : filteredSubs.length === 0 ? (
        <div className="bg-cyber-card border border-cyber-border p-12 text-center rounded-xl">
          <Trophy className="w-12 h-12 text-cyber-muted mx-auto mb-3" />
          <p className="text-white font-bold text-sm uppercase">NO EVALUATED SUBMISSIONS FOUND IN THIS REGISTRY</p>
        </div>
      ) : (
        <>
          {/* Top 3 Podium Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-end">
            {/* Rank 2 - Silver */}
            {topThree[1] && (
              <div className="bg-cyber-card border-2 border-slate-400/80 rounded-2xl p-6 text-center relative overflow-hidden shadow-[0_0_30px_rgba(148,163,184,0.15)] order-2 md:order-1">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-slate-400 to-transparent"></div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-400/20 text-slate-300 font-black text-xl mb-3 border border-slate-400/40">
                  🥈 #2
                </div>
                <div className="text-[10px] text-cyber-muted uppercase truncate">{topThree[1].hackathon?.title}</div>
                <h3 className="text-lg font-black text-white uppercase mt-1 truncate">{topThree[1].projectName}</h3>
                <div className="text-xs text-cyber-secondary uppercase mt-0.5 font-bold">TEAM: {topThree[1].team?.name}</div>

                <div className="mt-6 pt-4 border-t border-cyber-border flex items-center justify-between">
                  <span className="text-xs text-cyber-muted">AUDIT SCORE</span>
                  <span className="text-2xl font-black text-slate-300">{topThree[1].averageScore || 0} pts</span>
                </div>
              </div>
            )}

            {/* Rank 1 - Gold Champion */}
            {topThree[0] && (
              <div className="bg-cyber-card border-2 border-yellow-400 rounded-2xl p-8 text-center relative overflow-hidden shadow-[0_0_50px_rgba(250,204,21,0.25)] md:-translate-y-4 order-1 md:order-2">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-yellow-500 via-yellow-200 to-yellow-500"></div>
                <span className="absolute top-3 right-3 text-[9px] bg-yellow-400 text-black font-black px-2 py-0.5 rounded">
                  👑 CHAMPION
                </span>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-400/20 text-yellow-400 font-black text-2xl mb-4 border border-yellow-400/50 shadow-lg animate-bounce">
                  🏆 #1
                </div>
                <div className="text-xs text-yellow-400/80 uppercase font-bold truncate">{topThree[0].hackathon?.title}</div>
                <h3 className="text-2xl font-black text-white uppercase mt-1 truncate">{topThree[0].projectName}</h3>
                <div className="text-sm text-cyber-primary uppercase mt-1 font-bold">TEAM: {topThree[0].team?.name}</div>

                <div className="mt-6 pt-4 border-t border-cyber-border flex items-center justify-between">
                  <span className="text-xs text-cyber-muted">VERIFIED SCORE</span>
                  <span className="text-3xl font-black text-yellow-400">{topThree[0].averageScore || 0} pts</span>
                </div>
              </div>
            )}

            {/* Rank 3 - Bronze */}
            {topThree[2] && (
              <div className="bg-cyber-card border-2 border-amber-600/80 rounded-2xl p-6 text-center relative overflow-hidden shadow-[0_0_30px_rgba(217,119,6,0.15)] order-3">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-600/20 text-amber-500 font-black text-xl mb-3 border border-amber-600/40">
                  🥉 #3
                </div>
                <div className="text-[10px] text-cyber-muted uppercase truncate">{topThree[2].hackathon?.title}</div>
                <h3 className="text-lg font-black text-white uppercase mt-1 truncate">{topThree[2].projectName}</h3>
                <div className="text-xs text-cyber-secondary uppercase mt-0.5 font-bold">TEAM: {topThree[2].team?.name}</div>

                <div className="mt-6 pt-4 border-t border-cyber-border flex items-center justify-between">
                  <span className="text-xs text-cyber-muted">AUDIT SCORE</span>
                  <span className="text-2xl font-black text-amber-500">{topThree[2].averageScore || 0} pts</span>
                </div>
              </div>
            )}
          </div>

          {/* Search bar inside leaderboard */}
          <div className="bg-cyber-card border border-cyber-border p-4 rounded-xl mb-6 flex items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-cyber-muted" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search team, project title..."
                className="w-full bg-[#14141a] border border-cyber-border rounded px-10 py-2 text-xs text-white placeholder-cyber-muted focus:border-white outline-none"
              />
            </div>
            <span className="text-xs text-cyber-muted hidden sm:inline uppercase">
              SHOWING TOP {filteredSubs.length} AUDITED PROJECTS
            </span>
          </div>

          {/* Ranking Table */}
          <div className="bg-cyber-card border border-cyber-border rounded-xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#14141a] border-b border-cyber-border text-cyber-muted uppercase font-bold">
                  <tr>
                    <th className="p-4 w-16 text-center">RANK</th>
                    <th className="p-4">PROJECT TITLE</th>
                    <th className="p-4">TEAM SQUAD</th>
                    <th className="p-4">HACKATHON EVENT</th>
                    <th className="p-4">AUDIT STATUS</th>
                    <th className="p-4 text-right">TOTAL SCORE</th>
                    <th className="p-4 text-right">LINKS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyber-border/40">
                  {filteredSubs.map((sub, idx) => (
                    <tr key={sub._id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-center font-black text-base">
                        {idx === 0 ? '👑 1' : idx === 1 ? '🥈 2' : idx === 2 ? '🥉 3' : `#${idx + 1}`}
                      </td>
                      <td className="p-4 font-black text-white uppercase">{sub.projectName}</td>
                      <td className="p-4 font-bold text-cyber-primary uppercase">{sub.team?.name}</td>
                      <td className="p-4 text-cyber-muted">{sub.hackathon?.title}</td>
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-cyber-primary/10 text-cyber-primary border border-cyber-primary/30">
                          <CheckCircle2 className="w-3 h-3" /> {sub.status || 'Verified'}
                        </span>
                      </td>
                      <td className="p-4 text-right font-black text-lg text-white">
                        {sub.averageScore || 0} <span className="text-[10px] text-cyber-muted font-normal">pts</span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        {sub.githubRepo && (
                          <a
                            href={sub.githubRepo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block p-1.5 bg-[#1e1e26] text-white rounded hover:bg-white hover:text-black transition-colors"
                            title="GitHub Repository"
                          >
                            <Code className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {sub.liveDemoUrl && (
                          <a
                            href={sub.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block p-1.5 bg-cyber-secondary/20 text-cyber-secondary rounded hover:bg-cyber-secondary hover:text-black transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Leaderboard;
