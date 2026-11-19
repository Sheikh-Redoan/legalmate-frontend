import React from 'react';

interface ProfileCompletionCardProps {
  percentage: number;
}

export const ProfileCompletionCard: React.FC<ProfileCompletionCardProps> = ({ percentage }) => {
  const color = percentage >= 80 ? 'bg-emerald-500' : percentage >= 50 ? 'bg-blue-600' : 'bg-amber-500';
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700">Profile Completion</h3>
        <span className="text-lg font-bold text-gray-900">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {percentage < 100 && (
        <p className="text-xs text-gray-500 mt-2">
          Complete all sections to maximise your listing visibility.
        </p>
      )}
    </div>
  );
};
