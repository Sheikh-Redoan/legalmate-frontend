import { useState } from 'react';
import { Link, NavLink, Navigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Briefcase,
  PoundSterling,
  MapPin,
  Star,
  Mail,
  Bell,
  Settings,
  LogOut,
  Menu,
  ExternalLink,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useSolicitorLogout } from '../services/useSolicitorLogout';
import { ActionError } from './PortalPage';

const items = [
  ['overview', 'Overview', LayoutDashboard],
  ['profile', 'My Profile', User],
  ['services', 'Services & Specialisms', Briefcase],
  ['fees', 'Fees & Pricing', PoundSterling],
  ['location', 'Location & Contact', MapPin],
  ['reviews', 'Reviews', Star],
  ['enquiries', 'Enquiries', Mail],
  ['notifications', 'Notifications', Bell],
  ['settings', 'Account Settings', Settings],
] as const;

export function SolicitorGuard() {
  const { user, token } = useAuthStore();
  return token && user?.role === 'lawyer' ? (
    <Outlet key={user.id} />
  ) : (
    <Navigate replace to={user?.role === 'client' ? '/my-account' : '/solicitor/login'} />
  );
}

export function SolicitorPortalLayout() {
  const [open, setOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const logout = useSolicitorLogout();
  return (
    <div className="min-h-dvh bg-[#f7f9fc] lg:flex">
      <button
        className="lg:hidden flex items-center gap-3 p-4 bg-white border-b w-full"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={18} /> : <Menu size={18} />} Solicitor Portal
      </button>
      <aside
        className={`${open ? 'flex' : 'hidden'} lg:flex flex-col lg:sticky lg:top-0 lg:h-dvh overflow-y-auto lg:w-56 shrink-0 border-r bg-white p-3`}
      >
        <Link className="text-2xl px-2 pt-1 pb-6" to="/">
          LegalMate
        </Link>
        <p className="px-2 mb-2 text-[11px] font-bold tracking-widest text-legalBlue">
          SOLICITOR PORTAL
        </p>
        <nav className="space-y-1">
          {items.map(([url, label, Icon]) => (
            <NavLink
              key={url}
              to={url}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold ${isActive ? 'bg-legalBlue text-white' : 'hover:bg-slate-50'}`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto pt-6 px-2 space-y-3 text-sm">
          <Link className="flex items-center gap-3" to="/">
            <ExternalLink size={16} /> View public site
          </Link>
          <button
            className="flex items-center gap-3"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
          >
            <LogOut size={16} /> Sign out
          </button>
          <ActionError error={logout.error} />
          <div className="flex items-center gap-3 border-t pt-3">
            <span className="rounded-full bg-legalBlue text-white grid size-9 place-items-center">
              {user?.avatarInitials}
            </span>
            <strong>{user?.name}</strong>
          </div>
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
