import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from './store';
import { Sidebar, Navbar } from './components/Layout';
import { ToastContainer } from './components/UI';
import { CommandPaletteProvider } from './components/CommandPalette';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';

// Student pages
import StudentDashboard from './pages/student/Dashboard';
import StudentAcademics from './pages/student/Academics';
import StudentAssignments from './pages/student/Assignments';
import StudentCoding from './pages/student/CodingActivity';
import StudentGamification from './pages/student/Gamification';
import StudentMentorship from './pages/student/Mentorship';
import StudentInterviews from './pages/student/Interviews';
import StudentChatbot from './pages/student/Chatbot';
import StudentNotifications from './pages/student/Notifications';
import StudentProfile from './pages/student/Profile';

// Faculty pages
import FacultyDashboard from './pages/faculty/Dashboard';
import FacultyStudents from './pages/faculty/Students';
import FacultyAssignments from './pages/faculty/Assignments';
import FacultyInsights from './pages/faculty/Insights';
import FacultyMentorship from './pages/faculty/Mentorship';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminStudents from './pages/admin/Students';
import AdminFaculty from './pages/admin/Faculty';
import AdminConfiguration from './pages/admin/Configuration';

// Shared Settings/Profile placeholder
function SettingsPage() {
  const { theme, toggleTheme } = useAuthStore();
  return (
    <div className="page-content animate-fade">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Settings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Manage your preferences and account settings</p>
      </div>
      <div className="card" style={{ padding: 24, maxWidth: 480 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Appearance</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Dark Mode</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Toggle between light and dark interface</div>
          </div>
          <button
            onClick={toggleTheme}
            style={{
              width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
              background: theme === 'dark' ? '#4f46e5' : 'var(--border-default)',
              position: 'relative', transition: 'background 0.2s',
            }}
          >
            <div style={{
              width: 18, height: 18, borderRadius: '50%', background: '#fff',
              position: 'absolute', top: 3, transition: 'left 0.2s',
              left: theme === 'dark' ? 23 : 3,
            }} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Auth guard
function RequireAuth({ children, role }: { children: React.ReactNode; role?: string }) {
  const { isAuthenticated, user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    } else if (role && user?.role !== role) {
      navigate(`/${user?.role}/dashboard`, { replace: true });
    }
  }, [isAuthenticated, user, role, navigate]);

  if (!isAuthenticated) return null;
  if (role && user?.role !== role) return null;
  return <>{children}</>;
}

// Authenticated layout shell
function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <CommandPaletteProvider>
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <Navbar />
          <main style={{
            flex: 1, overflowY: 'auto',
            scrollbarWidth: 'thin',
            scrollbarColor: 'var(--border-default) transparent',
          }}>
            {children}
          </main>
        </div>
      </div>
      <ToastContainer />
    </CommandPaletteProvider>
  );
}

// Role-based redirect on root
function RootRedirect() {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  return <Navigate to={`/${user!.role}/dashboard`} replace />;
}

export default function App() {
  const { theme } = useAuthStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Root redirect */}
        <Route path="/app" element={<RootRedirect />} />

        {/* Student routes */}
        <Route path="/student/*" element={
          <RequireAuth role="student">
            <AppShell>
              <Routes>
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="academics" element={<StudentAcademics />} />
                <Route path="assignments" element={<StudentAssignments />} />
                <Route path="coding" element={<StudentCoding />} />
                <Route path="gamification" element={<StudentGamification />} />
                <Route path="mentorship" element={<StudentMentorship />} />
                <Route path="interviews" element={<StudentInterviews />} />
                <Route path="chatbot" element={<StudentChatbot />} />
                <Route path="notifications" element={<StudentNotifications />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AppShell>
          </RequireAuth>
        } />

        {/* Faculty routes */}
        <Route path="/faculty/*" element={
          <RequireAuth role="faculty">
            <AppShell>
              <Routes>
                <Route path="dashboard" element={<FacultyDashboard />} />
                <Route path="students" element={<FacultyStudents />} />
                <Route path="assignments" element={<FacultyAssignments />} />
                <Route path="insights" element={<FacultyInsights />} />
                <Route path="mentorship" element={<FacultyMentorship />} />
                <Route path="notifications" element={<StudentNotifications />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AppShell>
          </RequireAuth>
        } />

        {/* Admin routes */}
        <Route path="/admin/*" element={
          <RequireAuth role="admin">
            <AppShell>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="students" element={<AdminStudents />} />
                <Route path="faculty" element={<AdminFaculty />} />
                <Route path="configuration" element={<AdminConfiguration />} />
                <Route path="users" element={<AdminStudents />} />
                <Route path="roles" element={<AdminFaculty />} />
                <Route path="analytics" element={<AdminDashboard />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AppShell>
          </RequireAuth>
        } />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
