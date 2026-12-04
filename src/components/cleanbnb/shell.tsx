import { useEffect, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { House, Menu, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { site, services } from '@/config/site';

export function Brand() {
  return <Link to="/" className="brand" aria-label="CleanBnb, accueil"><House className="brand-mark" /><span>CleanBnb<span className="brand-sub">CONCIERGERIE</span></span></Link>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
    const chooseCta = () => {
      const buttons = Array.from(document.querySelectorAll<HTMLElement>('.primary-quote'));
      const visible = buttons.filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.top >= 0 && r.bottom <= window.innerHeight; });
      const mobile = window.matchMedia('(max-width: 767px)').matches;
      const winner = (mobile ? visible.find(el => el.closest('.mobile-bar')) : visible.find(el => !el.closest('.site-header'))) ?? visible[0];
      buttons.forEach(el => el.classList.toggle('coral-active', el === winner));
    };
    const frame = requestAnimationFrame(chooseCta);
    window.addEventListener('scroll', chooseCta, { passive: true });
    window.addEventListener('resize', chooseCta);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', chooseCta); window.removeEventListener('resize', chooseCta); };
  }, [location.pathname]);
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-background focus:p-3">Aller au contenu</a>
    <header className="site-header"><div className="container-wide header-inner">
      <Brand />
      <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-7">
        {services.map(service => <Link className="nav-link" key={service.path} to={service.path}>{service.title === 'Entreprises & bureaux' ? 'Entreprises' : service.title}</Link>)}
      </nav>
      <div className="hidden md:flex items-center gap-5"><span className="header-note"><span className="status-dot" />Paris & Île-de-France</span><Button variant="coral" asChild className="header-quote h-11 text-xs px-5"><a href="#devis">Devis en 60 s <ArrowUpRight /></a></Button></div>
      <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><Button variant="ghost" size="icon" className="md:hidden" aria-label="Ouvrir le menu" aria-expanded={open}><Menu /></Button></SheetTrigger><SheetContent><SheetTitle>CleanBnb</SheetTitle><SheetDescription>Conciergerie de ménage</SheetDescription><nav aria-label="Navigation mobile" className="flex flex-col gap-5 mt-8"><Link to="/" onClick={() => setOpen(false)} className="nav-link">Accueil</Link>{services.map(service => <Link key={service.path} to={service.path} onClick={() => setOpen(false)} className="nav-link">{service.title}</Link>)}<Button variant="navy" asChild><a href="#devis" onClick={() => setOpen(false)}>Devis en 60 s <ArrowUpRight /></a></Button></nav></SheetContent></Sheet>
    </div></header>
    <div className="mobile-bar">{site.telephone === 'À COMPLÉTER' ? <span className="flex items-center gap-2 text-xs text-primary"><Phone className="size-4" />Téléphone : à compléter</span> : <a href={`tel:${site.telephone}`} className="flex items-center gap-2 text-primary"><Phone className="size-4" />{site.telephone}</a>}<Button variant="coral" asChild><a href="#devis">Devis <ArrowUpRight /></a></Button></div>
  </>;
}
export function Footer() {
  return <footer className="site-footer"><div className="container-wide"><div className="footer-grid">
    <div><Brand /><p className="mt-5 max-w-60">Conciergerie de ménage à Paris & Île-de-France. Équipe salariée, assurée RC Pro.</p></div>
    <div><h3>Nos offres</h3><div className="footer-links">{services.map(service => <Link key={service.path} to={service.path}>{service.title}</Link>)}</div></div>
    <div><h3>Zone d’intervention</h3><p className="flex items-center gap-2"><MapPin className="size-4 text-secondary" />Paris & Île-de-France</p><p className="mt-3">75, 77, 78, 91, 92, 93, 94, 95</p></div>
    <div><h3>Nous contacter</h3><p>Téléphone : {site.telephone}</p><p>Email : {site.email}</p><p>Adresse : {site.adresse}</p>{site.instagram !== 'À COMPLÉTER' && <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>}</div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} CleanBnb. Tous droits réservés.</span><div className="flex flex-wrap gap-x-6 gap-y-2"><Link to="/mentions-legales">Mentions légales</Link><Link to="/confidentialite">Politique de confidentialité</Link><Link to="/cgv">CGV</Link></div></div></div></footer>;
}
