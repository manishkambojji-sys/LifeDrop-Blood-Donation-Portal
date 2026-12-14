import { usePortal } from '../context/PortalContext.jsx';
import { useToastTimeout } from '../hooks/useToastTimeout.js';
export default function Toast() {
  const { toast, dismissToast } = usePortal(); useToastTimeout(toast, dismissToast);
  if (!toast) return null;
  return <div className={`toast toast-${toast.tone}`} role={toast.tone === 'error' ? 'alert' : 'status'}><span className="toast-mark" aria-hidden="true">{toast.tone === 'error' ? '!' : '✓'}</span><span>{toast.message}</span><button aria-label="Dismiss notification" onClick={dismissToast}>×</button></div>;
}
