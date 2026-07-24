import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

// Layouts
import PublicLayout from './layouts/PublicLayout';

// Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Matches from './pages/public/Matches';
import News from './pages/public/News';
import Players from './pages/public/Players';
import AdminDashboard from './pages/admin/Dashboard';
import PlayerDashboard from './pages/player/Dashboard';
import AuthPage from './pages/AuthPage';

const ProtectedRoute = ({ children, role }) => {
  const { token, user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!token) {
    return <Navigate to={role === 'admin' ? '/auth?type=admin' : '/auth?type=player'} />;
  }

  if (role && user?.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/news" element={<News />} />
            <Route path="/players" element={<Players />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/auth" element={<AuthPage />} />
          {/* Keep old paths redirecting to new AuthPage for backward compatibility if needed, or replace */}
          <Route path="/admin/login" element={<Navigate to="/auth?type=admin" />} />
          <Route path="/player/login" element={<Navigate to="/auth?type=player" />} />
          <Route path="/player/register" element={<Navigate to="/auth?type=register" />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* Player Routes */}
          <Route path="/player/dashboard" element={
            <ProtectedRoute role="player">
              <PlayerDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
