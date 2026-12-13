import { useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import DonorForm from '../components/DonorForm.jsx';
import { usePortal } from '../context/PortalContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
export default function RegisterPage() {
  const { donors, loading, upsertDonor, notify } = usePortal(); const [params] = useSearchParams(); const navigate = useNavigate(); useDocumentTitle('Become a donor');
  const editing = useMemo(() => donors.find((donor)=>donor.id===params.get('edit')&&!donor.sample), [donors,params]);
  async function submit(value) { await upsertDonor({ ...value, ...(editing ? { id: editing.id } : {}), sample: false }); notify(editing ? 'Your profile has been updated.' : 'Your donor profile has been saved on this device.'); navigate('/donors'); }
  if (params.has('edit') && loading) return <main className="page-width page-main"><div className="loading-page">Loading donor profile…</div></main>;
  if (params.has('edit') && !editing) return <main className="page-width page-main"><div className="empty-state"><h2>Profile not found</h2><p>Only locally registered profiles can be edited.</p><Link className="button button-outline" to="/donors">Back to directory</Link></div></main>;
  return <main className="page-width page-main registration-layout"><div className="registration-aside" data-reveal><Link className="back-link" to="/donors">← Back to directory</Link><span className="eyebrow">A FEW DETAILS TO GET STARTED</span><h1>{editing?'Update your':'Your choice can'}<em> change a life.</em></h1><p>Create a local demo profile that appears in the donor directory immediately. In a production service, donor eligibility and contact information must be protected and verified securely.</p><div className="aside-note"><span className="note-icon">✓</span><div><strong>Your details, your choice</strong><small>This frontend demo stores information in this browser only.</small></div></div><div className="aside-note"><span className="note-icon">↗</span><div><strong>Stay in control</strong><small>Edit or remove your profile from the directory.</small></div></div></div><DonorForm key={editing?.id||'new'} initialValue={editing} onSubmit={submit} onError={(message)=>notify(message,'error')} submitLabel={editing?'Save changes':'Create my donor profile'}/></main>;
}
