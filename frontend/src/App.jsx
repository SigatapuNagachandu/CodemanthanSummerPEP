import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import Toast from './components/common/Toast.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';

// Pages
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import HackathonList from './pages/HackathonList.jsx';
import HackathonDetail from './pages/HackathonDetail.jsx';
import Teams from './pages/Teams.jsx';
import SubmissionForm from './pages/SubmissionForm.jsx';
import Leaderboard from './pages/Leaderboard.jsx';

// Dashboards
import CandidateLobby from './pages/dashboards/CandidateLobby.jsx';
import OrganizerDashboard from './pages/dashboards/OrganizerDashboard.jsx';
import JudgeDashboard from './pages/dashboards/JudgeDashboard.jsx';
import AdminDashboard from './pages/dashboards/AdminDashboard.jsx';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-mono-bg text-mono-text font-sans selection:bg-white selection:text-black">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/hackathons" element={<HackathonList />} />
              <Route path="/hackathons/:id" element={<HackathonDetail />} />
              <Route path="/leaderboard/:hackathonId?" element={<Leaderboard />} />

              {/* Protected Collaboration & Submission Routes */}
              <Route
                path="/teams"
                element={
                  <ProtectedRoute>
                    <Teams />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/submissions/new"
                element={
                  <ProtectedRoute>
                    <SubmissionForm />
                  </ProtectedRoute>
                }
              />

              {/* Role-Specific Dashboards */}
              <Route
                path="/dashboard/candidate"
                element={
                  <ProtectedRoute allowedRoles={['participant', 'admin']}>
                    <CandidateLobby />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/organizer"
                element={
                  <ProtectedRoute allowedRoles={['organizer', 'admin']}>
                    <OrganizerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/judge"
                element={
                  <ProtectedRoute allowedRoles={['judge', 'admin', 'organizer']}>
                    <JudgeDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <Toast />
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;
