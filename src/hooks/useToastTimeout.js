import { useEffect } from 'react';
export function useToastTimeout(toast, dismiss) {
  useEffect(() => { if (!toast) return undefined; const timer = window.setTimeout(dismiss, 4200); return () => window.clearTimeout(timer); }, [toast, dismiss]);
}
