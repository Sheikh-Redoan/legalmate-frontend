import React from 'react';
import { EnquiriesTable } from '../../components/EnquiriesTable';
import type { ClientEnquiry } from '@/types/clientPortal.types';

interface MyEnquiriesTabProps {
  enquiries: ClientEnquiry[];
}

export const MyEnquiriesTab: React.FC<MyEnquiriesTabProps> = ({ enquiries }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-6">My Enquiries</h2>
      <EnquiriesTable enquiries={enquiries} />
    </div>
  );
};
