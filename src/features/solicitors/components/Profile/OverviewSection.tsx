import React from 'react';
import { Check } from 'lucide-react';
import { Solicitor } from '../../../../types/solicitor.types';

export const OverviewSection: React.FC<{ solicitor: Solicitor }> = ({ solicitor }) => {
  // Split bio by double newline if present
  const bioParagraphs = solicitor.bio
    ? solicitor.bio.split('\n\n')
    : [
        'Calm, practical advice for separating couples, with a focus on resolving matters without court where possible.',
        'Harriet leads a small family team advising on divorce, finances and arrangements for children. The firm offers a free initial call so clients can understand their options before committing to any work.',
      ];

  const enquiryTopics = solicitor.specialisms && solicitor.specialisms.length > 0
    ? solicitor.specialisms
    : ['Divorce & separation', 'Child arrangements', 'Financial settlements'];

  return (
    <div className="w-full p-6 sm:p-8 bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start">
      <h2 className="text-sky-950 text-xl font-bold font-['Lora',serif] leading-7">
        Overview
      </h2>

      {/* Bio paragraphs */}
      <div className="pt-4 space-y-3">
        {bioParagraphs.map((para, idx) => (
          <p
            key={idx}
            className={`text-base font-normal font-['Source_Sans_3',sans-serif] leading-6 ${
              idx === 0 ? 'text-slate-700' : 'text-slate-600'
            }`}
          >
            {para}
          </p>
        ))}
      </div>

      {/* Can help with enquiries about */}
      <div className="w-full pt-6">
        <h3 className="text-sky-950 text-sm font-semibold font-['Source_Sans_3',sans-serif] leading-5">
          Can help with enquiries about
        </h3>

        <div className="pt-3 flex flex-col gap-2">
          {enquiryTopics.map((topic) => (
            <div key={topic} className="flex items-center gap-2">
              <div className="size-4 relative overflow-hidden shrink-0">
                <div className="w-3.5 h-3.5 left-[1.33px] top-[1.33px] absolute border-[1.33px] border-[#020DA8] rounded-full flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-[#020DA8] stroke-[3]" />
                </div>
              </div>
              <span className="text-slate-700 text-base font-normal font-['Source_Sans_3',sans-serif] leading-6">
                {topic}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
