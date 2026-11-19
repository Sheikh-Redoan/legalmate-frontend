import React, { useState } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Shield, Trash2, LogOut, Monitor } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useNavigate } from 'react-router-dom';

const MOCK_SESSIONS = [
  { id: '1', device: 'Chrome on MacBook Pro', location: 'Manchester, UK', lastActive: 'Now', current: true },
  { id: '2', device: 'Safari on iPhone 15', location: 'Manchester, UK', lastActive: '2 hours ago', current: false },
  { id: '3', device: 'Firefox on Windows', location: 'London, UK', lastActive: '3 days ago', current: false },
];

export const AccountSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const [sessions, setSessions] = useState(MOCK_SESSIONS);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const revokeSession = (id: string) => setSessions((s) => s.filter((sess) => sess.id !== id));

  const handleLogout = () => {
    logout();
    navigate('/solicitor/login');
  };

  return (
    <>
      <SEOHead title="Account Settings | Solicitor Portal" />
      <div className="p-6 max-w-2xl space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Account Settings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your security and active sessions.</p>
        </div>

        {/* Change password */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-semibold text-gray-700">Change Password</h2>
          </div>
          <Input
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <div className="flex justify-end">
            <Button disabled={!currentPassword || !newPassword}>Update Password</Button>
          </div>
        </div>

        {/* Active sessions */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Monitor className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-semibold text-gray-700">Active Sessions</h2>
          </div>
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-4 p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
                  {s.device}
                  {s.current && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Current</span>}
                </p>
                <p className="text-xs text-gray-500">{s.location} · {s.lastActive}</p>
              </div>
              {!s.current && (
                <button onClick={() => revokeSession(s.id)} className="text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Danger zone */}
        <div className="bg-red-50 rounded-xl border border-red-200 p-6 space-y-3">
          <h2 className="text-sm font-semibold text-red-800">Danger Zone</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700 font-medium">Sign out everywhere</p>
              <p className="text-xs text-red-500">This will terminate all active sessions.</p>
            </div>
            <Button variant="danger" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-1.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
