import React, { useState } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Bell, Mail, MessageSquare, Calendar } from 'lucide-react';

interface NotifPref {
  id: string;
  icon: React.ReactNode;
  label: string;
  description: string;
  email: boolean;
  sms: boolean;
}

export const NotificationsPage: React.FC = () => {
  const [prefs, setPrefs] = useState<NotifPref[]>([
    {
      id: 'new_enquiry',
      icon: <MessageSquare className="w-5 h-5 text-blue-600" />,
      label: 'New Enquiries',
      description: 'When a client submits an enquiry to your listing.',
      email: true,
      sms: true,
    },
    {
      id: 'appointment',
      icon: <Calendar className="w-5 h-5 text-purple-600" />,
      label: 'Appointments',
      description: 'Bookings, cancellations and reschedule requests.',
      email: true,
      sms: false,
    },
    {
      id: 'review',
      icon: <Bell className="w-5 h-5 text-amber-600" />,
      label: 'New Reviews',
      description: 'When a client leaves a Google review.',
      email: true,
      sms: false,
    },
    {
      id: 'platform',
      icon: <Mail className="w-5 h-5 text-gray-500" />,
      label: 'Platform Updates',
      description: 'Product news and feature announcements.',
      email: false,
      sms: false,
    },
  ]);

  const toggle = (id: string, channel: 'email' | 'sms') => {
    setPrefs((p) => p.map((pref) => pref.id === id ? { ...pref, [channel]: !pref[channel] } : pref));
  };

  return (
    <>
      <SEOHead title="Notifications | Solicitor Portal" />
      <div className="p-6 max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Notification Preferences</h1>
          <p className="text-sm text-gray-500 mt-0.5">Choose how and when we contact you.</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
          {/* Header row */}
          <div className="grid grid-cols-12 px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">
            <div className="col-span-8">Notification</div>
            <div className="col-span-2 text-center">Email</div>
            <div className="col-span-2 text-center">SMS</div>
          </div>
          {prefs.map((pref) => (
            <div key={pref.id} className="grid grid-cols-12 items-center px-5 py-4">
              <div className="col-span-8 flex items-start gap-3">
                <div className="p-2 bg-gray-50 rounded-lg flex-shrink-0">{pref.icon}</div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{pref.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{pref.description}</p>
                </div>
              </div>
              <div className="col-span-2 flex justify-center">
                <input
                  type="checkbox"
                  checked={pref.email}
                  onChange={() => toggle(pref.id, 'email')}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </div>
              <div className="col-span-2 flex justify-center">
                <input
                  type="checkbox"
                  checked={pref.sms}
                  onChange={() => toggle(pref.id, 'sms')}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button className="px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors">
            Save Preferences
          </button>
        </div>
      </div>
    </>
  );
};
