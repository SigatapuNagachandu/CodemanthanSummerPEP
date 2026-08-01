import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Terminal, Search, Filter, Calendar, Award, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const HackathonList = () => {
  const { user, isAuthenticated } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');

  useEffect(() => {
    fetchHackathons();
  }, [statusFilter, modeFilter]);

  const fetchHackathons = async () => {
    setLoading(true);
    try {
      let query = '?';
      if (statusFilter !== 'All') query += `status=${statusFilter}&`;
      if (modeFilter !== 'All') query += `mode=${modeFilter}&`;

      const res = await api.get(`/hackathons${query}`);
      if (res.data.success) {
        setHackathons(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching hackathons:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredHackathons = hackathons.filter((h) =>
    h.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.theme.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen py-12 px-6 max-w-7xl mx-auto cyber-grid-bg">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-cyber-border pb-8">
        <div>
          <span className="text-xs font-mono text-cyber-muted uppercase tracking-widest">CODEMANTHAN EVENTS REGISTRY</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-wide font-mono uppercase mt-1">
            GLOBAL HACKATHONS & SCREENINGS
          </h1>
          <p className="text-xs sm:text-sm text-cyber-muted font-mono uppercase mt-2">
            SELECT AN ALGORITHMIC ROUND TO REGISTER, JOIN A TEAM, OR REVIEW GRADED SUBMISSIONS.
          </p>
        </div>

        {isAuthenticated && (user.role === 'organizer' || user.role === 'admin') && (
          <Link
            to="/dashboard/organizer"
            className="px-6 py-3 bg-white text-black hover:bg-cyber-primary font-mono font-black text-xs uppercase rounded shadow-lg transition-all self-start md:self-auto flex items-center gap-2"
          >
            <Terminal className="w-4 h-4" />
            + CREATE HACKATHON
          </Link>
        )}
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-cyber-card border border-cyber-border p-4 rounded-lg mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-cyber-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title, theme or tech..."
            className="w-full bg-[#14141a] border border-cyber-border rounded px-10 py-2 text-xs font-mono text-white placeholder-cyber-muted focus:outline-none focus:border-white transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-[10px] font-mono text-cyber-muted uppercase flex items-center gap-1 mr-2">
            <Filter className="w-3 h-3" /> STATUS:
          </span>
          {['All', 'Registration Open', 'Ongoing', 'Upcoming', 'Completed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded transition-all ${
                statusFilter === st
                  ? 'bg-white text-black shadow-md'
                  : 'bg-[#14141a] text-cyber-muted border border-cyber-border hover:border-white/50'
              }`}
            >
              {st}
            </button>
          ))}

          <span className="text-[10px] font-mono text-cyber-muted uppercase ml-2 mr-1">MODE:</span>
          {['All', 'Online', 'Offline', 'Hybrid'].map((md) => (
            <button
              key={md}
              onClick={() => setModeFilter(md)}
              className={`px-3 py-1 text-[10px] font-mono font-bold uppercase rounded transition-all ${
                modeFilter === md
                  ? 'bg-cyber-primary text-black font-black'
                  : 'bg-[#14141a] text-cyber-muted border border-cyber-border hover:border-white/50'
              }`}
            >
              {md}
            </button>
          ))}
        </div>
      </div>

      {/* Hackathon Cards Grid */}
      {loading ? (
        <div className="text-center py-20 font-mono text-cyber-muted text-sm animate-pulse">
          ⚡ AUDITING & LOADING EVENT REGISTRY...
        </div>
      ) : filteredHackathons.length === 0 ? (
        <div className="bg-cyber-card border border-cyber-border p-12 text-center rounded-lg font-mono">
          <p className="text-white font-bold uppercase text-sm">NO HACKATHONS FOUND MATCHING YOUR CRITERIA</p>
          <button
            onClick={() => { setSearchTerm(''); setStatusFilter('All'); setModeFilter('All'); }}
            className="mt-4 px-4 py-2 bg-white text-black hover:bg-cyber-primary text-xs font-bold uppercase rounded transition-colors inline-block"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHackathons.map((h) => (
            <div
              key={h._id}
              className="bg-cyber-card border border-cyber-border hover:border-white/80 rounded-xl p-6 flex flex-col justify-between transition-all group relative overflow-hidden shadow-xl"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyber-primary via-white to-cyber-secondary opacity-75 group-hover:opacity-100 transition-opacity"></div>

              <div>
                <div className="flex items-center justify-between mb-3 pt-1">
                  <span className={`px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded border ${
                    h.status === 'Ongoing' ? 'bg-red-500/10 text-red-400 border-red-500/30' :
                    h.status === 'Registration Open' ? 'bg-cyber-primary/10 text-cyber-primary border-cyber-primary/30' :
                    'bg-cyber-border/80 text-cyber-muted border-cyber-border'
                  }`}>
                    {h.status}
                  </span>
                  <span className="text-[10px] font-mono text-cyber-muted uppercase bg-[#14141a] px-2 py-0.5 rounded border border-cyber-border">
                    {h.mode}
                  </span>
                </div>

                <h3 className="text-base font-black font-mono text-white uppercase tracking-wide group-hover:text-cyber-primary transition-colors">
                  {h.title}
                </h3>
                <div className="text-[11px] font-mono text-cyber-secondary uppercase mt-1">
                  THEME: {h.theme}
                </div>
                <p className="text-xs text-cyber-muted mt-3 line-clamp-3 font-mono leading-relaxed">
                  {h.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-cyber-border/60 space-y-3 font-mono">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-cyber-muted flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-cyber-primary" /> PRIZE POOL:
                  </span>
                  <span className="font-bold text-white">{h.prizePool}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-cyber-muted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyber-muted" /> STARTS:
                  </span>
                  <span className="text-white">{new Date(h.startDate).toLocaleDateString()}</span>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <Link
                    to={`/hackathons/${h._id}`}
                    className="flex-1 text-center py-2 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded transition-colors shadow-md"
                  >
                    REGISTER / DETAILS
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HackathonList;
