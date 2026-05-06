import { Link } from 'react-router-dom';
import { BookOpen, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/10 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl gradient-text mb-3">
              <BookOpen className="w-6 h-6 text-primary-500" /> FocusHub
            </Link>
            <p className="text-white/50 text-sm max-w-xs">
              The free virtual study room platform for students. Study together, stay focused, achieve more.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Platform</h4>
            <ul className="space-y-2 text-white/50 text-sm">
              <li><Link to="/#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link to="/rooms" className="hover:text-white transition-colors">Study Rooms</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Account</h4>
            <ul className="space-y-2 text-white/50 text-sm">
              <li><Link to="/register" className="hover:text-white transition-colors">Register</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">© 2026 FocusHub. Free for students, forever.</p>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
            className="text-white/40 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
