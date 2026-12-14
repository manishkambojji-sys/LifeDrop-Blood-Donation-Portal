import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { usePortal } from '../context/PortalContext.jsx';
import Brand from './Brand.jsx';
export default function Header() {
  const [open, setOpen] = useState(false);
  const { isLoggedIn, logout } = usePortal();
  const close = () => setOpen(false);
  return <header className="app-header"><nav className="nav-wrap" aria-label="Main navigation"><Brand />
    <button type="button" aria-controls="primary-navigation" className={`mobile-toggle ${open ? 'is-open' : ''}`} aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}><span/><span/><span/></button>
    <div id="primary-navigation" className={`nav-panel ${open ? 'is-open' : ''}`}><div className="nav-links">
      <NavLink to="/" onClick={close} end>Home</NavLink><a href="/#how-it-works" onClick={close}>How it works</a><NavLink to="/donors" onClick={close}>Find donors</NavLink><NavLink to="/requests" onClick={close}>Blood requests</NavLink><a href="/#about" onClick={close}>About</a>
    </div><div className="nav-actions">{isLoggedIn ? <><Link className="nav-login" to="/dashboard" onClick={close}>Dashboard</Link><button className="nav-login" onClick={() => { logout(); close(); }}>Log out</button></> : <Link className="nav-login" to="/login" onClick={close}>Log in</Link>}<Link className="button button-small button-primary" to="/register" onClick={close}>Become a donor <span aria-hidden="true">↗</span></Link></div></div>
  </nav></header>;
}
