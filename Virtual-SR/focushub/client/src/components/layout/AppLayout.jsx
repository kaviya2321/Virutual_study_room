import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import OnlineUsers from '../presence/OnlineUsers';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Main content */}
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>

          {/* Presence sidebar — hidden on mobile */}
          <aside className="hidden xl:block w-64 shrink-0">
            <div className="sticky top-24">
              <OnlineUsers />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
