import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, Briefcase, DollarSign, MapPin, Star,
  MessageSquare, Calendar, Bell, Settings, LogOut, ChevronRight, Menu, X
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { Avatar } from '@/components/ui/Avatar';
import { useState } from 'react';

const NAV_ITEMS = [
  { to: '/solicitor/portal/overview', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
  { to: '/solicitor/portal/profile', icon: <User className="w-5 h-5" />, label: 'Profile' },
  { to: '/solicitor/portal/services', icon: <Briefcase className="w-5 h-5" />, label: 'Services' },
  { to: '/solicitor/portal/fees', icon: <DollarSign className="w-5 h-5" />, label: 'Fees' },
  { to: '/solicitor/portal/location', icon: <MapPin className="w-5 h-5" />, label: 'Location' },
  { to: '/solicitor/portal/reviews', icon: <Star className="w-5 h-5" />, label: 'Reviews' },
  { to: '/solicitor/portal/enquiries', icon: <MessageSquare className="w-5 h-5" />, label: 'Enquiries' },
  { to: '/solicitor/portal/appointments', icon: <Calendar className="w-5 h-5" />, label: 'Appointments' },
  { to: '/solicitor/portal/notifications', icon: <Bell className="w-5 h-5" />, label: 'Notifications' },
  { to: '/solicitor/portal/settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
];

export const SolicitorPortalLayout: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/solicitor/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-navy-800">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">L</div>
          <span className="text-white font-semibold text-lg">LegalMate</span>
        </NavLink>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-blue-100 hover:bg-navy-800 hover:text-white'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-navy-800">
        <div className="flex items-center gap-3 mb-3">
          <Avatar name={user?.name || 'Solicitor'} size="sm" className="ring-2 ring-blue-400" />
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name || 'Your Firm'}</p>
            <p className="text-blue-200 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-blue-200 hover:bg-navy-800 hover:text-white text-sm transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-[#08123b] flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile overlay sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="relative flex flex-col w-64 bg-[#08123b] shadow-xl">
            <button
              className="absolute top-4 right-4 text-blue-200 hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1 rounded text-gray-500 hover:text-gray-700"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-semibold text-gray-900">Solicitor Portal</span>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
