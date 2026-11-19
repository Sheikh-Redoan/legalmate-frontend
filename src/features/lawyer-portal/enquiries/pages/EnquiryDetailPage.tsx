import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/api/queryKeys';
import { lawyerPortalApi } from '../../services/lawyerPortalApi';
import { EnquiryActionButtons } from '../components/EnquiryActionButtons';
import { EnquiryOutcomeDropdown } from '../components/EnquiryOutcomeDropdown';
import { PrivateNotesCard } from '../components/PrivateNotesCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { SEOHead } from '@/components/seo/SEOHead';
import { ArrowLeft, Phone, Mail, Video, Clock } from 'lucide-react';

const CONTACT_ICONS: Record<string, React.ReactNode> = {
  phone: <Phone className="w-4 h-4" />,
  email: <Mail className="w-4 h-4" />,
  video: <Video className="w-4 h-4" />,
};

export const EnquiryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data: enquiry, isLoading } = useQuery({
    queryKey: ['lawyer-portal', 'enquiry', id!],
    queryFn: () => lawyerPortalApi.getEnquiryById(id!),
    enabled: !!id,
  });

  const mutation = useMutation({
    mutationFn: (data: Parameters<typeof lawyerPortalApi.updateEnquiry>[1]) =>
      lawyerPortalApi.updateEnquiry(id!, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QUERY_KEYS.lawyerPortal.enquiries() });
    },
  });

  if (isLoading || !enquiry) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-48 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <>
      <SEOHead title={`Enquiry from ${enquiry.clientName} | Solicitor Portal`} />
      <div className="p-6 max-w-3xl space-y-6">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Enquiries
        </button>

        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                {enquiry.clientInitials}
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">{enquiry.clientName}</h1>
                <p className="text-sm text-gray-500">{enquiry.practiceArea}</p>
              </div>
            </div>
            <span className="text-xs font-medium px-3 py-1 bg-blue-50 text-blue-800 rounded-full capitalize">
              {enquiry.status}
            </span>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              {CONTACT_ICONS[enquiry.preferredContact]}
              <span className="capitalize">Prefers {enquiry.preferredContact}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 capitalize">
              <Clock className="w-4 h-4" />
              {enquiry.urgency}
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Enquiry Summary</h3>
            <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg p-4">{enquiry.summary}</p>
          </div>

          {/* Outcome */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Outcome</h3>
            <EnquiryOutcomeDropdown
              value={enquiry.outcome}
              onChange={(outcome) => mutation.mutate({ outcome: outcome as any })}
            />
          </div>

          {/* Actions */}
          <div className="pt-2 border-t border-gray-100">
            <EnquiryActionButtons
              status={enquiry.status}
              loading={mutation.isPending}
              onAccept={() => mutation.mutate({ status: 'accepted' })}
              onDecline={() => mutation.mutate({ status: 'declined' })}
              onRespond={() => mutation.mutate({ status: 'responded', respondedAt: new Date().toISOString() })}
            />
          </div>
        </div>

        {/* Private notes */}
        <PrivateNotesCard
          notes={enquiry.privateNotes}
          onSave={(notes) => mutation.mutate({ privateNotes: notes })}
        />
      </div>
    </>
  );
};
