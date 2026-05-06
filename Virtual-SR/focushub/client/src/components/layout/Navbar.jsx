import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, BookOpen, LogOut, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import NotificationBell from '../notifications/NotificationBell';
import StatusDot from '../presence/StatusDot';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const navLinks = [
    { to: '/',         label: 'Home' },
    { to: '/features', label: 'Features' },
    { to: '/rooms',    label: 'Study Rooms' },
    { to: '/dashboard',label: 'Dashboard' },
    { to: '/about',    label: 'About' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl gradient-text">
            <BookOpen className="w-6 h-6 text-primary-500" />
            FocusHub
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(({ to, label }) => (
              <NavLink key={to} to={to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${isActive ? 'text-primary-400' : 'text-white/70 hover:text-white'}`
                }>
                {label}
              </NavLink>
            ))}
          </div>

          {/* Auth section */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <NotificationBell />
                <Link to={`/profile/${user.username}`}
                  className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
                  <div className="relative">
                    {user.avatarUrl
                      ? <img src={user.avatarUrl} alt={user.username} className="w-8 h-8 rounded-full object-cover" />
                      : <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold">
                          {user.username[0].toUpperCase()}
                        </div>
                    }
                    <StatusDot status="online" size="sm"
                      className="absolute -bottom-0.5 -right-0.5 border-2 border-dark-900 rounded-full" />
                  </div>
                  <span>{user.username}</span>
                </Link>
                <button onClick={handleLogout} data-testid="navbar-logout-btn"
                  className="flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-sm py-2 px-4">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">Register</Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden text-white/80" onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="navbar-mobile-menu-btn" aria-label="Toggle menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-dark-800 border-t border-white/10 px-4 py-4 space-y-3">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} onClick={() => setMobileOpen(false)}
              className="block text-white/80 hover:text-white py-2 text-sm font-medium">
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="btn-secondary text-sm py-2 text-left">
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-secondary text-sm py-2 text-center">Login</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary text-sm py-2 text-center">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
