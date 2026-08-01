import React, { useState, useEffect } from 'react';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { Shield, Users, Terminal, Code, Award, CheckCircle2, Trash2, Edit } from 'lucide-react';

const AdminDashboard = () => {
  const { showToast } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users'); // 'users' | 'hackathons'

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, hackRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/hackathons'),
      ]);

      if (statsRes.data.success) setStats(statsRes.data.data);
      if (usersRes.data.success) setUsers(usersRes.data.data);
      if (hackRes.data.success) setHackathons(hackRes.data.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await api.put(`/admin/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        showToast(`User role updated to ${newRole}!`, 'success');
        fetchAdminData();
      }
    } catch (error) {
      showToast('Failed to update user role.', 'error');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to remove this user from the security gates?')) return;
    try {
      const res = await api.delete(`/admin/users/${userId}`);
      if (res.data.success) {
        showToast('User deleted securely.', 'success');
        fetchAdminData();
      }
    } catch (error) {
      showToast('Failed to delete user.', 'error');
    }
  };

  const handleDeleteHackathon = async (hackId) => {
    if (!window.confirm('Are you sure you want to delete this hackathon protocol?')) return;
    try {
      const res = await api.delete(`/hackathons/${hackId}`);
      if (res.data.success) {
        showToast('Hackathon protocol terminated.', 'success');
        fetchAdminData();
      }
    } catch (error) {
      showToast('Failed to delete hackathon.', 'error');
    }
  };

  return (
    <div className="min-h-screen py-10 px-6 max-w-7xl mx-auto cyber-grid-bg font-mono">
      <div className="pb-6 border-b border-cyber-border mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase">
            ADMIN GATEKEEPER DASHBOARD
          </h1>
          <p className="text-xs text-cyber-muted uppercase tracking-wider mt-1">
            GLOBAL PLATFORM OVERSIGHT, USER CREDENTIAL MANAGEMENT, AND AUDIT SYSTEM STATISTICS.
          </p>
        </div>

        <div className="bg-black/60 border border-red-500/40 px-4 py-2 rounded-lg text-right">
          <div className="text-[10px] text-cyber-muted uppercase">SECURITY PRIVILEGES</div>
          <div className="text-sm font-black text-red-400 uppercase flex items-center gap-1.5 mt-0.5">
            <Shield className="w-4 h-4 text-red-400" /> ROOT ADMINISTRATOR
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-cyber-muted animate-pulse text-sm">
          ⚡ AUDITING GLOBAL GATEKEEPER LOGS...
        </div>
      ) : (
        <>
          {/* Global Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-white/10 text-white flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] text-cyber-muted uppercase">TOTAL USERS</div>
                <div className="text-2xl font-black text-white">{stats?.totalUsers || users.length || 0}</div>
              </div>
            </div>

            <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-white/10 text-white flex items-center justify-center">
                <Terminal className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] text-cyber-muted uppercase">HACKATHONS</div>
                <div className="text-2xl font-black text-white">{stats?.totalHackathons || hackathons.length || 0}</div>
              </div>
            </div>

            <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-white/10 text-white flex items-center justify-center">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] text-cyber-muted uppercase">SUBMISSIONS</div>
                <div className="text-2xl font-black text-white">{stats?.totalSubmissions || 0}</div>
              </div>
            </div>

            <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded bg-white/10 text-white flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] text-cyber-muted uppercase">PROCTORS / JUDGES</div>
                <div className="text-2xl font-black text-white">{stats?.totalJudges || users.filter(u => u.role === 'judge').length || 0}</div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-cyber-border mb-6">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'users' ? 'border-white text-white bg-white/5' : 'border-transparent text-cyber-muted hover:text-white'
              }`}
            >
              👥 USER CREDENTIAL GATES ({users.length})
            </button>
            <button
              onClick={() => setActiveTab('hackathons')}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
                activeTab === 'hackathons' ? 'border-white text-white bg-white/5' : 'border-transparent text-cyber-muted hover:text-white'
              }`}
            >
              ⚔️ GLOBAL HACKATHON REGISTRY ({hackathons.length})
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'users' && (
            <div className="bg-cyber-card border border-cyber-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#14141a] border-b border-cyber-border text-cyber-muted uppercase font-bold">
                    <tr>
                      <th className="p-4">USER NAME</th>
                      <th className="p-4">EMAIL ADDRESS</th>
                      <th className="p-4">ASSIGNED ROLE</th>
                      <th className="p-4">REGISTERED DATE</th>
                      <th className="p-4 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cyber-border/40">
                    {users.map((u) => (
                      <tr key={u._id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white uppercase flex items-center gap-2">
                          <img src={u.avatar || 'https://api.dicebear.com/7.x/bottts/svg?seed=' + u.name} alt="" className="w-6 h-6 rounded-full" />
                          {u.name}
                        </td>
                        <td className="p-4 text-cyber-muted">{u.email}</td>
                        <td className="p-4">
                          <select
                            value={u.role}
                            onChange={(e) => handleRoleChange(u._id, e.target.value)}
                            className="bg-[#181822] border border-cyber-border text-white px-2 py-1 rounded text-[11px] font-mono outline-none"
                          >
                            <option value="participant">Participant</option>
                            <option value="organizer">Organizer</option>
                            <option value="judge">Judge</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td className="p-4 text-cyber-muted">{new Date(u.createdAt).toLocaleDateString()}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteUser(u._id)}
                            className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-500/10 transition-colors"
                            title="Delete User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'hackathons' && (
            <div className="bg-cyber-card border border-cyber-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#14141a] border-b border-cyber-border text-cyber-muted uppercase font-bold">
                    <tr>
                      <th className="p-4">HACKATHON TITLE</th>
                      <th className="p-4">THEME</th>
                      <th className="p-4">STATUS</th>
                      <th className="p-4">PRIZE POOL</th>
                      <th className="p-4 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cyber-border/40">
                    {hackathons.map((h) => (
                      <tr key={h._id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-bold text-white uppercase">{h.title}</td>
                        <td className="p-4 text-cyber-muted">{h.theme}</td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-cyber-primary/10 text-cyber-primary border border-cyber-primary/30">
                            {h.status}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-white">{h.prizePool}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteHackathon(h._id)}
                            className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-500/10 transition-colors"
                            title="Delete Hackathon"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
