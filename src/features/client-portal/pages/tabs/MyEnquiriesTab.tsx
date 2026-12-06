import React from 'react';
import { EnquiriesTable } from '../../components/EnquiriesTable';
import type { ClientEnquiry } from '@/types/clientPortal.types';

interface MyEnquiriesTabProps {
  enquiries: ClientEnquiry[];
}

export const MyEnquiriesTab: React.FC<MyEnquiriesTabProps> = ({ enquiries }) => {
  return (
    <div>
      <h2 className="text-2xl font-serif font-semibold mb-3">My enquiries ({enquiries.length})</h2>
      <EnquiriesTable enquiries={enquiries} />
    </div>
  );
};
