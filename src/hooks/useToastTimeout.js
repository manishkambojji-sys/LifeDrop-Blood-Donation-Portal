import { useEffect } from 'react';

const TOAST_DURATION_MS = 4200;
export function useToastTimeout(toast, dismiss) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(dismiss, TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toast, dismiss]);
}
