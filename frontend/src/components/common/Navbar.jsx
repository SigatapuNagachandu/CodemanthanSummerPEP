import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Shield, Settings, LogOut, User, LayoutDashboard, Terminal, Users, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, isAuthenticated, logout, demoLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin': return '/dashboard/admin';
      case 'organizer': return '/dashboard/organizer';
      case 'judge': return '/dashboard/judge';
      default: return '/dashboard/candidate';
    }
  };

  const getRoleBadge = (role) => {
    const styles = {
      admin: 'bg-red-500/10 text-red-500 border-red-500/20',
      organizer: 'bg-white/10 text-white border-white/20',
      judge: 'bg-white/10 text-white border-white/20',
      participant: 'bg-white/10 text-white border-white/20',
    };
    return styles[role] || styles.participant;
  };

  const navLinks = [
    { path: '/hackathons', label: 'Hackathons', icon: Terminal },
    { path: '/teams', label: 'Teams', icon: Users },
    { path: '/leaderboard/all', label: 'Leaderboard', icon: Trophy },
  ];

  if (isAuthenticated) {
    navLinks.push({
      path: getDashboardPath(),
      label: user.role === 'participant' ? 'My Lobby' : 'Dashboard',
      icon: LayoutDashboard
    });
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-mono-bg/80 backdrop-blur-xl border-b border-mono-border px-6 py-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-white text-black font-extrabold flex items-center justify-center font-sans tracking-tight shadow-hard group-hover:shadow-hard-hover transition-all"
          >
            CM
          </motion.div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-mono-muted transition-colors font-sans leading-none">
              CODEMANTHAN
            </span>
            <span className="text-[10px] uppercase font-mono text-mono-muted tracking-widest mt-1">
              Platform v4.0
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname.startsWith(link.path.split('/')[1] ? `/${link.path.split('/')[1]}` : link.path);
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                className="relative flex items-center gap-2 py-2 text-mono-muted hover:text-white transition-colors group"
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}`} />
                <span className={isActive ? 'text-white font-semibold' : ''}>{link.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute -bottom-4 left-0 right-0 h-0.5 bg-white"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Auth / Profile Controls */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => demoLogin('participant')}
            title="Instant Demo Mode"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold text-mono-muted hover:text-black border border-mono-border hover:bg-white transition-all"
          >
            <Shield className="w-3.5 h-3.5" />
            DEMO
          </button>

          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 bg-mono-card border border-mono-border px-3 py-1.5 hover:border-white transition-all"
              >
                <img
                  src={user?.avatar || 'https://api.dicebear.com/7.x/bottts/svg?seed=' + (user?.name || 'User')}
                  alt={user?.name || 'User'}
                  className="w-7 h-7 object-cover grayscale border border-mono-border"
                />
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-white uppercase tracking-tight leading-none">
                    {user?.name || 'User'}
                  </div>
                  <div className="text-[10px] text-mono-muted uppercase tracking-widest font-mono mt-0.5">
                    {user?.role || 'participant'}
                  </div>
                </div>
                <Settings className="w-4 h-4 text-mono-muted group-hover:text-white transition-colors" />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 bg-mono-card border border-mono-border shadow-2xl py-2 z-50"
                  >
                    <div className="px-4 py-3 border-b border-mono-border">
                      <p className="text-sm font-semibold text-white truncate">{user?.name || 'User'}</p>
                      <p className="text-xs text-mono-muted truncate mt-1">{user?.email || 'No email'}</p>
                      <span className={`inline-block mt-2 px-2 py-0.5 text-[9px] font-mono uppercase border ${getRoleBadge(user?.role || 'participant')}`}>
                        {user?.role || 'participant'}
                      </span>
                    </div>

                    <Link
                      to={getDashboardPath()}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-mono-text hover:bg-white hover:text-black transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-mono-text hover:bg-white hover:text-black transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Profile
                    </Link>

                    <div className="border-t border-mono-border mt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-500 hover:text-white transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-bold font-sans tracking-tight text-mono-muted hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2 text-sm font-bold font-sans tracking-tight bg-white text-black hover:bg-black hover:text-white border border-transparent hover:border-white transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
