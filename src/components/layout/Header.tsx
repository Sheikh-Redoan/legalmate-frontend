import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User, ArrowRight, LogOut, ChevronDown } from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useCompareStore } from '../../stores/useCompareStore';
import { useSolicitorLogout } from '@/features/lawyer-portal/services/useSolicitorLogout';
import { useToast } from '@/context/ToastContext';
import { apiErrorMessage } from '@/api/axiosClient';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signInDropdownOpen, setSignInDropdownOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const selectedSolicitors = useCompareStore((state) => state.selectedSolicitors);
  const navigate = useNavigate();
  const solicitorLogout = useSolicitorLogout();
  const toast = useToast();
  const location = useLocation();
  const accountHeader = location.pathname.replace(/\/$/, '') === '/my-account' && user?.role === 'client';

  const handleLogout = () => {
    if (user?.role === 'lawyer') {
      if (!solicitorLogout.isPending) solicitorLogout.mutate(undefined, { onError: err => toast.error('Sign out failed', apiErrorMessage(err)) });
      return;
    }
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Find a solicitor', path: '/solicitors' },
    { label: 'Practice Areas', path: '/practice-areas' },
    { label: 'For Solicitors', path: '/for-solicitors' },
    ...(selectedSolicitors.length > 0
      ? [{ label: `Compare (${selectedSolicitors.length})`, path: '/compare' }]
      : []),
  ];

  return (
    <header className={`sticky top-0 z-50 w-full backdrop-blur-[10px] border-b transition-all duration-300 ${accountHeader ? 'bg-white border-slate-200' : 'bg-stone-950/85 border-white/10'}`}>
      <div className={accountHeader ? 'max-w-[1170px] mx-auto px-5' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-10'}>
        <div className="flex items-center justify-between h-18 sm:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group transition-transform active:scale-95"
          >
            <span className={`text-2xl tracking-tight font-source ${accountHeader ? 'text-slate-900 font-medium' : 'text-white font-bold'}`}>
              LegalMate
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-medium font-['Source_Sans_3',sans-serif] transition-colors duration-200 relative py-1 ${
                    accountHeader ? 'text-slate-900 hover:text-legalBlue' : isActive
                      ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#020DA8] after:rounded-full'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {accountHeader && user ? <div className="flex items-center gap-3">
              <details className="relative"><summary aria-label="Account menu" className="list-none flex items-center gap-1 cursor-pointer"><span className="grid place-items-center size-9 rounded-full bg-legalBlue text-white font-semibold">{user.avatarInitials.slice(0, 1)}</span><ChevronDown size={18} /></summary>
                <div className="absolute right-0 top-full mt-2 rounded-lg border shadow-md p-2 bg-white whitespace-nowrap"><button className="px-3 py-1" onClick={handleLogout}>Sign out</button></div>
              </details><Link to="/solicitor/register" className="rounded-lg bg-legalBlue text-white px-4 py-3 font-semibold">Join as a Solicitor</Link>
            </div> : isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                {user.role === 'lawyer' ? (
                  <Link
                    to="/solicitor/portal"
                    className="px-4 py-2 bg-[#020DA8] hover:bg-blue-700 text-white text-sm font-semibold font-['Source_Sans_3'] rounded-lg shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <span>Solicitor Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/my-account"
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold font-['Source_Sans_3'] rounded-lg shadow-sm transition-all flex items-center gap-2"
                  >
                    <User className="w-4 h-4 text-brand-300" />
                    <span>My Account</span>
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  title="Sign out"
                  className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 relative">
                {/* Sign In Dropdown / Link */}
                <div className="relative">
                  <button
                    onClick={() => setSignInDropdownOpen(!signInDropdownOpen)}
                    onBlur={() => setTimeout(() => setSignInDropdownOpen(false), 200)}
                    className="px-3 py-2 text-white text-base font-semibold font-['Source_Sans_3'] hover:text-white/90 rounded-lg hover:bg-white/5 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Sign In</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </button>

                  {signInDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-stone-900 border border-white/15 rounded-xl shadow-2xl py-1 z-50 backdrop-blur-xl">
                      <Link
                        to="/login"
                        className="block px-4 py-2 text-sm font-['Source_Sans_3'] text-white hover:bg-white/10 transition-colors"
                        onClick={() => setSignInDropdownOpen(false)}
                      >
                        Client Sign In
                      </Link>
                      <Link
                        to="/solicitor/login"
                        className="block px-4 py-2 text-sm font-['Source_Sans_3'] text-white hover:bg-white/10 transition-colors border-t border-white/10"
                        onClick={() => setSignInDropdownOpen(false)}
                      >
                        Solicitor Portal Sign In
                      </Link>
                    </div>
                  )}
                </div>

                {/* Join as a Solicitor Button */}
                <Link
                  to="/solicitor/register"
                  className="px-4 py-2.5 bg-[#020DA8] hover:bg-[#001cd9] text-white text-base font-semibold font-['Source_Sans_3'] rounded-lg shadow-[0px_1px_3px_0px_rgba(0,0,0,0.10)] transition-all duration-200 active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  Join as a Solicitor
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${accountHeader ? 'text-slate-900' : 'text-white/90 hover:text-white hover:bg-white/10'}`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-stone-950/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-4">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium font-['Source_Sans_3'] text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            {isAuthenticated && user ? (
              <>
                {user.role === 'lawyer' ? (
                  <Link
                    to="/solicitor/portal"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 px-4 bg-[#020DA8] text-white text-center rounded-lg font-semibold font-['Source_Sans_3']"
                  >
                    Solicitor Portal
                  </Link>
                ) : (
                  <Link
                    to="/my-account"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 px-4 bg-white/10 border border-white/20 text-white text-center rounded-lg font-semibold font-['Source_Sans_3']"
                  >
                    My Account ({user.name})
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 px-4 bg-white/5 border border-white/10 text-white/80 hover:text-white text-center rounded-lg font-medium font-['Source_Sans_3'] cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-center rounded-lg font-semibold font-['Source_Sans_3']"
                >
                  Client Sign In
                </Link>
                <Link
                  to="/solicitor/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/15 text-white/90 text-center rounded-lg font-medium font-['Source_Sans_3'] text-sm"
                >
                  Solicitor Portal Login
                </Link>
                <Link
                  to="/solicitor/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 px-4 bg-[#020DA8] hover:bg-[#001cd9] text-white text-center rounded-lg font-semibold font-['Source_Sans_3'] shadow-md"
                >
                  Join as a Solicitor
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
