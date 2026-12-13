import { useEffect, useRef, useState } from 'react';
import { BLOOD_GROUPS, emptyDonor } from '../data/demoData.js';
import { validateDonor } from '../utils/donors.js';
export default function DonorForm({ initialValue, onSubmit, submitLabel = 'Save donor profile', onCancel, onError }) {
  const [form, setForm] = useState(() => ({ ...emptyDonor, ...(initialValue || {}) }));
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nameRef = useRef(null);
  useEffect(() => { nameRef.current?.focus({ preventScroll: true }); }, []);
  const change = (event) => { const { name, value, checked, type } = event.target; setForm((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value })); };
  async function submit(event) {
    event.preventDefault(); setError('');
    if (isSubmitting) return;
    const validationError = validateDonor(form);
    if (validationError) { setError(validationError); return; }
    setIsSubmitting(true);
    try { await onSubmit(form); }
    catch (reason) { const message = reason instanceof Error ? reason.message : 'Could not save this donor profile. Please try again.'; setError(message); onError?.(message); }
    finally { setIsSubmitting(false); }
  }
  return <form className="form-card" onSubmit={submit}><div className="form-intro"><span className="form-step">{initialValue ? 'UPDATE PROFILE' : 'JOIN THE COMMUNITY'}</span><h2>{initialValue ? 'Keep your profile current' : 'Become a LifeDrop donor'}</h2><p>We only save this demo profile in your current browser.</p></div><div className="form-grid">
    <div className="form-field"><label htmlFor="donor-name">Full name</label><input ref={nameRef} data-autofocus id="donor-name" name="name" value={form.name} onChange={change} placeholder="Your name" required minLength="2"/></div>
    <div className="form-field"><label htmlFor="donor-age">Age</label><input id="donor-age" name="age" type="number" min="18" max="100" value={form.age} onChange={change} required/></div>
    <div className="form-field"><label htmlFor="donor-gender">Gender</label><select id="donor-gender" name="gender" value={form.gender} onChange={change} required><option value="">Choose an option</option><option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option></select></div>
    <div className="form-field"><label htmlFor="donor-group">Blood group</label><select id="donor-group" name="bloodGroup" value={form.bloodGroup} onChange={change} required><option value="">Choose a group</option>{BLOOD_GROUPS.map((group) => <option key={group}>{group}</option>)}</select></div>
    <div className="form-field"><label htmlFor="donor-phone">Phone number</label><input id="donor-phone" name="phone" type="tel" value={form.phone} onChange={change} placeholder="+91 98765 43210" required/></div>
    <div className="form-field"><label htmlFor="donor-email">Email</label><input id="donor-email" name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required/></div>
    <div className="form-field"><label htmlFor="donor-city">City</label><input id="donor-city" name="city" value={form.city} onChange={change} placeholder="Your city" required/></div>
    <div className="form-field"><label htmlFor="donor-address">Area / address</label><input id="donor-address" name="address" value={form.address} onChange={change} placeholder="Locality or area" required/></div>
    <div className="form-field"><label htmlFor="donor-last">Last donation date</label><input id="donor-last" name="lastDonation" type="date" value={form.lastDonation} onChange={change}/></div>
    <label className="form-check"><input type="checkbox" name="available" checked={form.available} onChange={change}/><span><strong>Available to be contacted</strong><small>Update this any time in your profile.</small></span></label>
  </div>{error && <p className="inline-error" role="alert">{error}</p>}<div className="form-actions"><button type="submit" className="button button-primary" disabled={isSubmitting}>{isSubmitting ? 'Saving profile…' : submitLabel} {!isSubmitting && <span>↗</span>}</button>{onCancel && <button type="button" className="button button-quiet" onClick={onCancel} disabled={isSubmitting}>Cancel</button>}</div><p className="privacy-note">Demo profiles are stored locally and are not verified or shared with blood banks.</p></form>;
}
