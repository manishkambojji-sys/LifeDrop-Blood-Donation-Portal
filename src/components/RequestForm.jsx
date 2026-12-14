import { useEffect, useRef, useState } from 'react';
import { BLOOD_GROUPS, emptyRequest } from '../data/demoData.js';
import { digitsOnly } from '../utils/format.js';
export default function RequestForm({ onSubmit, onCancel, onError }) {
  const [form, setForm] = useState(emptyRequest); const [error, setError] = useState(''); const [isSubmitting, setIsSubmitting] = useState(false); const patientRef = useRef(null);
  useEffect(() => { patientRef.current?.focus({ preventScroll: true }); }, []);
  const change = (event) => setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  async function submit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setError('');

    const contactDigits = digitsOnly(form.phone).length;
    if (contactDigits < 10 || contactDigits > 15) {
      setError('Enter a valid contact number with 10–15 digits.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(form);
      setForm(emptyRequest);
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : 'Could not save the blood request. Please try again.';
      setError(message);
      onError?.(message);
    } finally {
      setIsSubmitting(false);
    }
  }
  return <form className="form-card request-form" onSubmit={submit}><div className="form-grid">
    <div className="form-field"><label htmlFor="patient">Patient name</label><input ref={patientRef} data-autofocus id="patient" name="patientName" value={form.patientName} onChange={change} required/></div>
    <div className="form-field"><label htmlFor="request-group">Blood group needed</label><select id="request-group" name="bloodGroup" value={form.bloodGroup} onChange={change} required><option value="">Choose a group</option>{BLOOD_GROUPS.map((group) => <option key={group}>{group}</option>)}</select></div>
    <div className="form-field"><label htmlFor="hospital">Hospital</label><input id="hospital" name="hospital" value={form.hospital} onChange={change} required/></div>
    <div className="form-field"><label htmlFor="request-city">City</label><input id="request-city" name="city" value={form.city} onChange={change} required/></div>
    <div className="form-field"><label htmlFor="units">Units required</label><input id="units" name="units" type="number" min="1" max="20" value={form.units} onChange={change} required/></div>
    <div className="form-field"><label htmlFor="contact">Contact number</label><input id="contact" name="phone" type="tel" value={form.phone} onChange={change} required/></div>
    <div className="form-field"><label htmlFor="urgency">Urgency</label><select id="urgency" name="urgency" value={form.urgency} onChange={change}><option>Standard</option><option>Urgent</option><option>Critical</option></select></div>
    <div className="form-field"><label htmlFor="request-notes">Additional information <span className="optional">(optional)</span></label><input id="request-notes" name="notes" value={form.notes} onChange={change} placeholder="Anything donors should know"/></div>
  </div>{error && <p className="inline-error" role="alert">{error}</p>}<div className="form-actions"><button className="button button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving request…' : 'Publish demo request'} {!isSubmitting && <span>↗</span>}</button>{onCancel && <button className="button button-quiet" type="button" onClick={onCancel} disabled={isSubmitting}>Cancel</button>}</div><p className="privacy-note">This request stays on this device. It has not been sent to a hospital or fulfilled.</p></form>;
}
