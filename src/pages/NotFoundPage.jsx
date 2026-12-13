import { Link } from 'react-router-dom';
export default function NotFoundPage(){return <main className="page-width page-main"><div className="empty-state not-found"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>We lost this <em>drop.</em></h1><p>The page you’re looking for isn’t here.</p><Link className="button button-primary" to="/">Return home <span>↗</span></Link></div></main>}
