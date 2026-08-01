import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Users, Plus, UserCheck, Shield, Key, ArrowRight, CheckCircle2, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Teams = () => {
  const { user, isAuthenticated, showToast } = useAuth();
  const [myTeams, setMyTeams] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('my'); // 'my' | 'create' | 'join'
  const [createData, setCreateData] = useState({ name: '', hackathonId: '' });
  const [joinCode, setJoinCode] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTeamsData();
  }, []);

  const fetchTeamsData = async () => {
    setLoading(true);
    try {
      const [teamsRes, hacksRes] = await Promise.all([
        isAuthenticated ? api.get('/teams/my').catch(() => ({ data: { success: false } })) : Promise.resolve({ data: { success: false } }),
        api.get('/hackathons?status=Registration Open'),
      ]);

      if (teamsRes.data.success) {
        setMyTeams(teamsRes.data.data);
      }
      if (hacksRes.data.success) {
        setHackathons(hacksRes.data.data);
        if (hacksRes.data.data.length > 0) {
          setCreateData((prev) => ({ ...prev, hackathonId: hacksRes.data.data[0]._id }));
        }
      }
    } catch (error) {
      console.error('Error fetching teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast('Please sign in to create a team.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post('/teams', createData);
      if (res.data.success) {
        showToast(`Team "${res.data.data.name}" formed! Invite code: ${res.data.data.inviteCode}`, 'success');
        setCreateData({ name: '', hackathonId: hackathons[0]?._id || '' });
        setActiveTab('my');
        fetchTeamsData();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to create team.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleJoinTeam = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast('Please sign in to join a team.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post('/teams/join', { inviteCode: joinCode.trim().toUpperCase() });
      if (res.data.success) {
        showToast(`Joined team "${res.data.data.name}" successfully!`, 'success');
        setJoinCode('');
        setActiveTab('my');
        fetchTeamsData();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Invalid invite code or team full.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-6 max-w-7xl mx-auto cyber-grid-bg font-mono">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-cyber-border pb-8">
        <div>
          <span className="text-xs font-mono text-cyber-muted uppercase tracking-widest">COLLABORATION NETWORK</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-wide uppercase mt-1">
            HACKATHON TEAMS & SQUADS
          </h1>
          <p className="text-xs sm:text-sm text-cyber-muted uppercase mt-2">
            FORM A HIGH-PERFORMANCE CODING SQUAD, SHARE INVITE CODES, AND BUILD AUDITED SUBMISSIONS TOGETHER.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('create')}
            className="px-5 py-2.5 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded shadow-lg transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> FORM NEW TEAM
          </button>
          <button
            onClick={() => setActiveTab('join')}
            className="px-5 py-2.5 bg-[#14141a] border border-cyber-border hover:border-white text-white font-bold text-xs uppercase rounded transition-all flex items-center gap-1.5"
          >
            <Key className="w-4 h-4 text-cyber-primary" /> JOIN WITH CODE
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-cyber-border mb-8">
        <button
          onClick={() => setActiveTab('my')}
          className={`px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'my' ? 'border-white text-white bg-white/5' : 'border-transparent text-cyber-muted hover:text-white'
          }`}
        >
          👥 MY REGISTERED SQUADS ({myTeams.length})
        </button>
        <button
          onClick={() => setActiveTab('create')}
          className={`px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'create' ? 'border-white text-white bg-white/5' : 'border-transparent text-cyber-muted hover:text-white'
          }`}
        >
          ⚡ FORM A NEW SQUAD
        </button>
        <button
          onClick={() => setActiveTab('join')}
          className={`px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
            activeTab === 'join' ? 'border-white text-white bg-white/5' : 'border-transparent text-cyber-muted hover:text-white'
          }`}
        >
          🔑 ENTER INVITE CODE
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-cyber-muted animate-pulse text-sm">
          ⚡ SCANNING TEAM NETWORK...
        </div>
      ) : activeTab === 'my' ? (
        myTeams.length === 0 ? (
          <div className="bg-cyber-card border border-cyber-border p-12 text-center rounded-xl space-y-4">
            <Users className="w-12 h-12 text-cyber-muted mx-auto" />
            <h3 className="text-base font-bold text-white uppercase">YOU ARE NOT PART OF ANY ACTIVE TEAMS</h3>
            <p className="text-xs text-cyber-muted max-w-md mx-auto">
              Form a squad to collaborate on code submissions, or join your teammates using their 6-character alphanumeric invite code.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <button
                onClick={() => setActiveTab('create')}
                className="px-5 py-2 bg-white text-black hover:bg-cyber-primary font-bold text-xs uppercase rounded transition-colors"
              >
                CREATE TEAM
              </button>
              <button
                onClick={() => setActiveTab('join')}
                className="px-5 py-2 bg-[#1e1e26] text-white hover:border-white border border-cyber-border font-bold text-xs uppercase rounded transition-colors"
              >
                JOIN WITH CODE
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myTeams.map((team) => (
              <div key={team._id} className="bg-cyber-card border border-cyber-border hover:border-white/60 rounded-xl p-6 flex flex-col justify-between shadow-xl transition-all">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] text-cyber-primary font-bold bg-cyber-primary/10 px-2 py-0.5 rounded border border-cyber-primary/30 uppercase truncate max-w-[180px]">
                      {team.hackathon?.title || 'Hackathon Event'}
                    </span>
                    <span className="text-xs font-black text-white bg-black/60 px-2.5 py-1 rounded border border-cyber-border">
                      CODE: {team.inviteCode}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-white uppercase">{team.name}</h3>
                  <p className="text-xs text-cyber-muted mt-1 uppercase">LEADER: <span className="text-white">{team.leader?.name}</span></p>

                  <div className="mt-6 pt-4 border-t border-cyber-border/40">
                    <div className="text-[10px] text-cyber-muted uppercase font-bold mb-2.5">
                      MEMBERS ({team.members?.length} / {team.hackathon?.maxTeamSize || 4})
                    </div>
                    <div className="space-y-2">
                      {team.members?.map((mem) => (
                        <div key={mem._id || mem} className="flex items-center justify-between bg-[#14141a] px-3 py-2 rounded border border-cyber-border text-xs">
                          <span className="text-white font-bold uppercase">{mem.name || 'Member'}</span>
                          <span className="text-[10px] text-cyber-muted uppercase">{mem._id === team.leader?._id ? '👑 LEADER' : 'MEMBER'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-cyber-border/60 flex items-center justify-between">
                  <Link
                    to={`/hackathons/${team.hackathon?._id || team.hackathon}`}
                    className="text-xs text-cyber-secondary hover:underline font-bold uppercase flex items-center gap-1"
                  >
                    VIEW HACKATHON <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/submissions/new"
                    state={{ hackathonId: team.hackathon?._id || team.hackathon, teamId: team._id }}
                    className="px-4 py-1.5 bg-white text-black hover:bg-cyber-primary font-black text-xs uppercase rounded transition-colors shadow"
                  >
                    SUBMIT CODE
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )
      ) : activeTab === 'create' ? (
        <div className="max-w-xl mx-auto bg-cyber-card border-2 border-white rounded-xl p-8 shadow-2xl">
          <h2 className="text-xl font-extrabold text-white uppercase mb-2">⚡ FORM A NEW HACKATHON SQUAD</h2>
          <p className="text-xs text-cyber-muted mb-6">
            Create a team to receive a unique 6-character invite code. Share this code with your teammates so they can join your sandbox squad.
          </p>

          <form onSubmit={handleCreateTeam} className="space-y-5 text-xs">
            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">SELECT HACKATHON EVENT</label>
              <select
                required
                value={createData.hackathonId}
                onChange={(e) => setCreateData({ ...createData, hackathonId: e.target.value })}
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white focus:border-white outline-none font-mono"
              >
                <option value="" disabled>-- Choose Open Hackathon --</option>
                {hackathons.map((h) => (
                  <option key={h._id} value={h._id}>{h.title} ({h.status})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-cyber-muted uppercase font-bold mb-2">SQUAD / TEAM NAME</label>
              <input
                type="text"
                required
                value={createData.name}
                onChange={(e) => setCreateData({ ...createData, name: e.target.value })}
                placeholder="e.g. CyberTitans, DevMatrix, AlgoGods"
                className="w-full bg-[#14141a] border border-cyber-border rounded px-4 py-3 text-white placeholder-cyber-muted focus:border-white outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-white text-black hover:bg-cyber-primary font-black text-sm uppercase rounded shadow-xl transition-all"
            >
              {submitting ? 'GENERATING INVITE CODE...' : 'CREATE SQUAD & GET INVITE CODE →'}
            </button>
          </form>
        </div>
      ) : (
        <div className="max-w-md mx-auto bg-cyber-card border-2 border-white rounded-xl p-8 shadow-2xl text-center">
          <div className="w-12 h-12 rounded-full bg-cyber-primary/20 text-cyber-primary flex items-center justify-center mx-auto mb-4">
            <Key className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold text-white uppercase mb-2">🔑 JOIN EXISTING TEAM</h2>
          <p className="text-xs text-cyber-muted mb-6">
            Enter the 6-character alphanumeric invite code provided by your team leader to join their squad.
          </p>

          <form onSubmit={handleJoinTeam} className="space-y-4 text-xs">
            <input
              type="text"
              required
              maxLength={8}
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="e.g. HACK26"
              className="w-full bg-[#14141a] border-2 border-cyber-border rounded px-4 py-3.5 text-center text-lg font-black tracking-widest text-white placeholder-cyber-muted focus:border-cyber-primary outline-none uppercase"
            />

            <button
              type="submit"
              disabled={submitting || !joinCode.trim()}
              className="w-full py-3.5 bg-white text-black hover:bg-cyber-primary font-black text-sm uppercase rounded shadow-xl transition-all disabled:opacity-50"
            >
              {submitting ? 'AUTHORIZING SQUAD ACCESS...' : 'JOIN SQUAD IMMEDIATELY →'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Teams;
