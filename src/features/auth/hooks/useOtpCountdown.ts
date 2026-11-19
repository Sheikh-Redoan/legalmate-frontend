import { useState, useEffect, useCallback } from 'react';
import { RESEND_OTP_COOLDOWN_SECONDS } from '../../../config/constants';

export function useOtpCountdown(initialSeconds: number = RESEND_OTP_COOLDOWN_SECONDS) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let timer: any = null;
    if (isActive && secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0) {
      setIsActive(false);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isActive, secondsLeft]);

  const restart = useCallback((seconds: number = initialSeconds) => {
    setSecondsLeft(seconds);
    setIsActive(true);
  }, [initialSeconds]);

  const canResend = secondsLeft === 0;

  return {
    secondsLeft,
    canResend,
    restart,
  };
}
