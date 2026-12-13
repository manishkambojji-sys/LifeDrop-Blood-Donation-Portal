import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchDonors, readSavedDonors, saveDonor, deleteDonor } from '../services/donorService.js';
import { fetchRequests, saveRequest, updateRequestRecord, deleteRequest } from '../services/requestService.js';
import { readSession, signIn, signOut } from '../services/authService.js';

const PortalContext = createContext(null);
export function PortalProvider({ children }) {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [user, setUser] = useState(readSession);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  // useEffect starts both reads. Each Promise handles its own data and failure.
  useEffect(() => {
    let active = true;
    const report = (message) => {
      if (active) setError((previous) => previous ? `${previous} ${message}` : message);
    };
    const donorLoad = fetchDonors()
      .then((records) => { if (active) setDonors(records); })
      .catch((reason) => {
        if (!active) return;
        report(`Could not load the donor directory: ${reason.message}`);
        try { setDonors(readSavedDonors()); }
        catch { report('Saved donor profiles could not be read.'); }
      });
    const requestLoad = fetchRequests()
      .then((records) => { if (active) setRequests(records); })
      .catch((reason) => report(reason.message));
    Promise.all([donorLoad, requestLoad]).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);
  const notify = useCallback((message, tone = 'success') => setToast({ id: Date.now(), message, tone }), []);
  const dismissToast = useCallback(() => setToast(null), []);
  const upsertDonor = useCallback(async (donor) => {
    const next = await saveDonor(donor, donors);
    setDonors(next);
    return next.find((item) => item.id === donor.id) || next[0];
  }, [donors]);
  const removeDonor = useCallback(async (id) => { setDonors(await deleteDonor(id, donors)); }, [donors]);
  const createRequest = useCallback(async (request) => { const next = await saveRequest(request, requests); setRequests(next); return next[0]; }, [requests]);
  const updateRequest = useCallback(async (id, updates) => { const next = await updateRequestRecord(id, updates, requests); setRequests(next); }, [requests]);
  const removeRequest = useCallback(async (id) => { setRequests(await deleteRequest(id, requests)); }, [requests]);
  const login = useCallback((email, name) => { const next = signIn(email, name); setUser(next); return next; }, []);
  const logout = useCallback(() => {
    try { signOut(); setUser(null); notify('You have logged out of the demo session.'); }
    catch (reason) { notify(reason instanceof Error ? reason.message : 'Could not clear the demo session. Please try again.', 'error'); }
  }, [notify]);

  const value = useMemo(() => ({ donors, requests, user, isLoggedIn: Boolean(user), loading, error, toast, notify, dismissToast, upsertDonor, removeDonor, createRequest, updateRequest, removeRequest, login, logout }), [donors, requests, user, loading, error, toast, notify, dismissToast, upsertDonor, removeDonor, createRequest, updateRequest, removeRequest, login, logout]);
  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}
export function usePortal() {
  const context = useContext(PortalContext);
  if (!context) throw new Error('usePortal must be used inside PortalProvider');
  return context;
}
