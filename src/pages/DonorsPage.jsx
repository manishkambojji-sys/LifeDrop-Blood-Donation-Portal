import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import DonorCard from '../components/DonorCard.jsx';
import DonorForm from '../components/DonorForm.jsx';
import Modal from '../components/Modal.jsx';
import { BLOOD_GROUPS } from '../data/demoData.js';
import { usePortal } from '../context/PortalContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { formatDate, initials } from '../utils/format.js';
import { filterDonors } from '../utils/donors.js';
export default function DonorsPage() {
  const { donors, loading, error, upsertDonor, removeDonor, notify } = usePortal();
  const [params, setParams] = useSearchParams();
  const requestedGroup = params.get('bloodGroup') || '';
  // useState keeps donor filters and pagination in sync with the rendered directory.
  const [name, setName] = useState(''); const [city, setCity] = useState(''); const [bloodGroup, setBloodGroup] = useState(requestedGroup);
  const [availability, setAvailability] = useState('all'); const [sort, setSort] = useState('name'); const [page, setPage] = useState(1); const [selected, setSelected] = useState(null); const [editing, setEditing] = useState(null);
  // useRef focuses the existing search field without triggering another render.
  const searchRef = useRef(null); const modalTriggerRef = useRef(null); const perPage = 6;
  useDocumentTitle('Find donors');
  // useEffect focuses search on mount and syncs the selected group with the URL.
  useEffect(() => { searchRef.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    setBloodGroup(requestedGroup);
    setPage(1);
  }, [requestedGroup]);
  const filtered = useMemo(
    () => filterDonors(donors, { name, city, bloodGroup, availability, sort }),
    [donors, name, city, bloodGroup, availability, sort],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, pages);
  const current = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);
  function clear() { setName(''); setCity(''); setBloodGroup(''); setAvailability('all'); setSort('name'); setPage(1); setParams({}); }
  async function submitEdit(value) { await upsertDonor(value); setEditing(null); notify('Donor profile updated.'); }
  function showDetails(donor,event) { modalTriggerRef.current=event.currentTarget; setSelected(donor); }
  function showEdit(donor,event) { modalTriggerRef.current=event.currentTarget; setEditing(donor); }
  async function deleteProfile(donor) {
    if (!window.confirm(`Delete ${donor.name}’s profile from this browser?`)) return;
    try { await removeDonor(donor.id); setSelected(null); notify('Donor profile removed.'); }
    catch (reason) { notify(reason instanceof Error ? reason.message : 'Could not remove this profile.', 'error'); }
  }
  return <main className="page-width page-main"><div className="page-title-row" data-reveal><div><span className="eyebrow">THE COMMUNITY DIRECTORY</span><h1>Find a donor <em>near you.</em></h1><p>Search sample profiles and local registrations. Demo data is not verified.</p></div><Link to="/register" className="button button-primary">Register as donor <span>↗</span></Link></div>
    <section className="directory-panel"><div className="directory-toolbar"><div className="directory-search"><label className="sr-only" htmlFor="search-name">Search donor name</label><span>⌕</span><input ref={searchRef} id="search-name" value={name} onChange={(event)=>{setName(event.target.value);setPage(1);}} placeholder="Search donor name"/><label className="sr-only" htmlFor="search-city">Search city</label><input id="search-city" value={city} onChange={(event)=>{setCity(event.target.value);setPage(1);}} placeholder="City or area"/></div><div className="directory-controls"><label><span>Blood group</span><select value={bloodGroup} onChange={(event)=>{setBloodGroup(event.target.value);setPage(1);}}><option value="">All groups</option>{BLOOD_GROUPS.map((group)=><option key={group}>{group}</option>)}</select></label><label><span>Availability</span><select value={availability} onChange={(event)=>{setAvailability(event.target.value);setPage(1);}}><option value="all">Any status</option><option value="available">Available</option><option value="unavailable">Unavailable</option></select></label><label><span>Sort by</span><select value={sort} onChange={(event)=>setSort(event.target.value)}><option value="name">Name</option><option value="city">City</option><option value="group">Blood group</option></select></label><button className="button button-quiet clear-button" onClick={clear}>Clear filters</button></div></div>
      <div className="directory-results"><div className="result-count"><span role="status" aria-atomic="true"><strong>{filtered.length}</strong> profiles found</span><span>Sample profiles are labelled clearly</span></div>{error && <div className="empty-state error-state">{error}</div>}{loading ? <div className="skeleton-list">{[1,2,3].map((item)=><div className="skeleton-card" key={item}/>)}</div> : filtered.length ? <><div className="donor-list">{current.map((donor)=><DonorCard key={donor.id} donor={donor} onDetails={showDetails} onEdit={showEdit} onDelete={deleteProfile}/>)}</div>{pages>1 && <div className="pagination"><button className="button button-outline button-small" disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}>← Previous</button><span>Page {currentPage} of {pages}</span><button className="button button-outline button-small" disabled={currentPage===pages} onClick={()=>setPage(currentPage+1)}>Next →</button></div>}</> : <div className="empty-state"><span className="empty-icon">⌕</span><h2>No matching profiles</h2><p>Try broadening your search or clearing some filters.</p><button className="button button-outline" onClick={clear}>Reset search</button></div>}</div>
    </section>
    {selected && <Modal title="Donor profile" returnFocusRef={modalTriggerRef} onClose={()=>setSelected(null)}><div className="profile-modal"><div className="profile-modal-head"><div className="avatar avatar-large">{initials(selected.name)}</div><div><span className="blood-chip">{selected.bloodGroup}</span><h3>{selected.name}</h3><span className={`availability ${selected.available?'available':'unavailable'}`}><i/>{selected.available?'Available':'Unavailable'}</span></div></div><div className="profile-facts"><div><small>Location</small><strong>{selected.city}{selected.address?`, ${selected.address}`:''}</strong></div><div><small>Last donation</small><strong>{formatDate(selected.lastDonation)}</strong></div><div><small>Age / gender</small><strong>{selected.age} · {selected.gender}</strong></div></div>{selected.sample ? <p className="privacy-note">Sample profile. Contact details are intentionally not included.</p> : <div className="contact-actions"><a className="button button-primary" href={`tel:${selected.phone}`}>Call donor <span>↗</span></a><a className="button button-outline" href={`mailto:${selected.email}`}>Email</a></div>}</div></Modal>}
    {editing && <Modal title="Edit donor profile" wide returnFocusRef={modalTriggerRef} onClose={()=>setEditing(null)}><DonorForm initialValue={editing} onSubmit={submitEdit} onError={(message)=>notify(message,'error')} submitLabel="Save changes" onCancel={()=>setEditing(null)}/></Modal>}
  </main>;
}
