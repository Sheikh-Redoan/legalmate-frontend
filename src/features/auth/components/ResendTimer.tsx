import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useOtpCountdown } from '../hooks/useOtpCountdown';

export interface ResendTimerProps {
  onResend: () => Promise<void> | void;
}

export const ResendTimer: React.FC<ResendTimerProps> = ({ onResend }) => {
  const { secondsLeft, canResend, restart } = useOtpCountdown();

  const handleResend = async () => {
    if (!canResend) return;
    await onResend();
    restart();
  };

  return (
    <div className="text-center text-xs text-slate-500">
      {canResend ? (
        <button
          type="button"
          onClick={handleResend}
          className="font-semibold text-brand-700 hover:text-brand-800 transition-colors inline-flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Resend verification code</span>
        </button>
      ) : (
        <span>
          Resend code in <strong className="font-mono text-slate-700">{secondsLeft}s</strong>
        </span>
      )}
    </div>
  );
};
