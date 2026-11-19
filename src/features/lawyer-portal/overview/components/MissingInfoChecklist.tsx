import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ChevronRight } from 'lucide-react';

interface MissingInfoChecklistProps {
  missingFields: string[];
}

const FIELD_LINKS: Record<string, string> = {
  'Profile photo': '/solicitor/portal/profile',
  'Free consultation toggle': '/solicitor/portal/fees',
  'Accreditations': '/solicitor/portal/profile',
  'Office location': '/solicitor/portal/location',
  'Practice areas': '/solicitor/portal/services',
};

export const MissingInfoChecklist: React.FC<MissingInfoChecklistProps> = ({ missingFields }) => {
  if (missingFields.length === 0) return null;

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="w-4 h-4 text-amber-500" />
        <h3 className="text-sm font-semibold text-gray-700">Missing Information</h3>
      </div>
      <ul className="space-y-2">
        {missingFields.map((field) => (
          <li key={field}>
            <Link
              to={FIELD_LINKS[field] || '/solicitor/portal/profile'}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-sm text-gray-700">{field}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
