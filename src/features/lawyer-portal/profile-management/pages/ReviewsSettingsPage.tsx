import React, { useState } from 'react';
import { SEOHead } from '@/components/seo/SEOHead';
import { Star, ExternalLink, RefreshCw, ToggleLeft, ToggleRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const MOCK_REVIEWS = [
  { id: '1', author: 'James O.', rating: 5, text: 'Excellent solicitor, very thorough and professional.', date: '2026-11-01', visible: true },
  { id: '2', author: 'Sarah B.', rating: 4, text: 'Very helpful throughout the conveyancing process.', date: '2026-10-15', visible: true },
  { id: '3', author: 'Mohammed R.', rating: 5, text: 'Helped me understand my employment rights clearly.', date: '2026-09-28', visible: false },
];

export const ReviewsSettingsPage: React.FC = () => {
  const [reviews, setReviews] = useState(MOCK_REVIEWS);

  const toggleVisible = (id: string) => {
    setReviews((r) => r.map((rev) => rev.id === id ? { ...rev, visible: !rev.visible } : rev));
  };

  return (
    <>
      <SEOHead title="Reviews | Solicitor Portal" />
      <div className="p-6 max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Reviews</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage your Google reviews shown on your listing.</p>
          </div>
          <button className="flex items-center gap-2 text-sm text-blue-700 font-medium hover:text-blue-800">
            <RefreshCw className="w-4 h-4" />
            Sync Reviews
          </button>
        </div>

        {/* Average */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 flex items-center gap-6">
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">4.8</p>
            <div className="flex justify-center gap-0.5 mt-1">
              {[1,2,3,4,5].map((s) => (
                <Star key={s} className={`w-4 h-4 ${s <= 4 ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1">{reviews.length} reviews</p>
          </div>
          <div className="flex-1">
            <a
              href="https://business.google.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-blue-700 hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              Manage on Google Business
            </a>
            <p className="text-xs text-gray-400 mt-1">Reviews sync automatically every 24 hours.</p>
          </div>
        </div>

        {/* Individual reviews */}
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r.id} className={`bg-white rounded-xl border p-5 ${!r.visible ? 'opacity-60' : 'border-gray-100'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-gray-900">{r.author}</span>
                    <span className="text-xs text-gray-400">{r.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} className={`w-3 h-3 ${s <= r.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700">{r.text}</p>
                </div>
                <button onClick={() => toggleVisible(r.id)} className="text-gray-400 hover:text-blue-600 transition-colors flex-shrink-0">
                  {r.visible ? <ToggleRight className="w-6 h-6 text-blue-600" /> : <ToggleLeft className="w-6 h-6" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
