import React from 'react';
import { TrendingUp, Eye, MessageSquare, BarChart3 } from 'lucide-react';

interface ListingActivityCardProps {
  profileViews: number;
  profileViewsTrend: number;
  totalEnquiries: number;
  newEnquiries: number;
  conversionRate: number;
  responseRate: number;
  avgResponseTime: string;
}

export const ListingActivityCard: React.FC<ListingActivityCardProps> = ({
  profileViews,
  profileViewsTrend,
  totalEnquiries,
  newEnquiries,
  conversionRate,
  responseRate,
  avgResponseTime,
}) => {
  const metrics = [
    {
      icon: <Eye className="w-5 h-5 text-blue-600" />,
      label: 'Profile Views',
      value: profileViews.toLocaleString(),
      sub: profileViewsTrend >= 0 ? `+${profileViewsTrend}% this month` : `${profileViewsTrend}% this month`,
      subColor: profileViewsTrend >= 0 ? 'text-emerald-600' : 'text-red-500',
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-purple-600" />,
      label: 'Total Enquiries',
      value: totalEnquiries.toString(),
      sub: `${newEnquiries} new`,
      subColor: 'text-blue-600',
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-amber-600" />,
      label: 'Conversion Rate',
      value: `${conversionRate}%`,
      sub: 'Enquiries → clients',
      subColor: 'text-gray-400',
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-emerald-600" />,
      label: 'Response Rate',
      value: `${responseRate}%`,
      sub: `Avg ${avgResponseTime}`,
      subColor: 'text-gray-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {metrics.map((m) => (
        <div key={m.label} className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-gray-50 rounded-lg">{m.icon}</div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{m.value}</p>
          <p className="text-xs text-gray-500 mt-0.5">{m.label}</p>
          <p className={`text-xs font-medium mt-1 ${m.subColor}`}>{m.sub}</p>
        </div>
      ))}
    </div>
  );
};
