import { useId, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { Star, Users, ShieldCheck, BadgeEuro, House, Building2, UserRound, ArrowRight, ArrowUpRight, Check, MapPin, Plus, Leaf, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { services, testimonials, site } from '@/config/site';
import { calculateTaxCredit } from '@/lib/lead-schema';
import interior from '@/assets/interieur.webp.asset.json';
export const profileIcons = { airbnb: House, entreprise: Building2, particulier: UserRound };
export function SectionHeading({ title, description, eyebrow, center = false }: { title: string; description?: string; eyebrow?: string; center?: boolean }) {
  return <div className={`section-heading ${center ? 'center' : ''}`}>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
// REMPLACER PAR UNE VRAIE PHOTO : photographie générée d’un intérieur parisien, non représentative d’un logement client.
export function ImagePlaceholder({ eager = false }: { eager?: boolean }) {
  return <div className="hero-media"><img className="hero-photo" src={interior.url} alt="Salon parisien lumineux, moulures haussmanniennes, parquet et mobilier soigneusement préparé" width="1536" height="1024" loading={eager ? 'eager' : 'lazy'} /><div className="photo-label"><MapPin className="size-3 text-secondary" />Paris & Île-de-France</div><div className="quality-card"><div className="quality-heading"><ShieldCheck className="size-5" />Contrôle qualité</div>{['Linge changé', 'Salle de bain', 'Cuisine', 'Photos de fin d’intervention'].map(item => <div className="quality-line" key={item}><Check />{item}</div>)}</div></div>;
}
export function Hero({ title, subtitle, home = false }: { title?: string; subtitle?: string; home?: boolean }) {
  return <section className="hero"><div className="container-wide hero-grid"><div><div className="eyebrow">Conciergerie de ménage · Paris & Île-de-France</div><h1>{home ? <>Un ménage impeccable,<br />par une équipe <span className="highlight">salariée et assurée.</span></> : title}</h1><p className="hero-description">{subtitle ?? 'Hôtes Airbnb, entreprises, particuliers : les mêmes intervenants formés, la même exigence d’hôtellerie. Estimation en 60 secondes.'}</p><div className="hero-actions"><Button variant="coral" size="lg" asChild><a href="#devis">Demander un devis en 60 s <ArrowUpRight /></a></Button>{home && <Button variant="outline" size="lg" asChild><a href="#parcours">Choisir mon parcours <ArrowRight /></a></Button>}</div><div className="hero-footnote"><ShieldCheck />Équipe salariée · Assurance RC Pro</div></div><ImagePlaceholder eager /></div></section>;
}
export function TrustBar() {
  return <div className="trust-bar"><div className="container-wide trust-grid">{[[Star, `${site.note}/5 · ${site.avis} avis Google`], [Users, 'Équipe 100 % salariée'], [ShieldCheck, 'Assurance RC Pro'], [BadgeEuro, 'Crédit d’impôt 50 %']].map(([Icon, text], index) => { if (typeof Icon === 'string' || typeof text !== 'string' || !Icon) return null; return <div className="trust-item" key={index}><Icon />{text}</div>; })}</div></div>;
}
export function ServiceCard({ service }: { service: typeof services[number] }) {
  const Icon = profileIcons[service.profile];
  return <article className={`service-card ${service.profile === 'airbnb' ? 'featured' : ''}`}>{service.profile === 'airbnb' && <span className="popular-label">L’exigence hôtelière</span>}<div className="service-icon"><Icon className="size-6" /></div><span className="service-eyebrow">{service.eyebrow}</span><h3>{service.title}</h3><p>{service.description}</p><Link to={service.path}>{service.cta}<ArrowUpRight className="size-4" /></Link></article>;
}
export function TaxCreditSimulator() {
  const [hours, setHours] = useState(8); const id = useId(); const amount = calculateTaxCredit(hours);
  return <div className="simulator"><div className="flex items-center gap-2 text-secondary text-xs mb-3"><BadgeEuro className="size-5" />CRÉDIT D’IMPÔT 50 %</div><h3>30 €/h devient 15 €/h</h3><div className="flex items-center justify-between text-xs"><label htmlFor={id}>Heures par mois</label><strong className="text-primary">{hours} heures</strong></div><input id={id} type="range" min="2" max="40" step="1" value={hours} onChange={e => setHours(Number(e.target.value))} /><div className="flex justify-between text-[10px] text-muted-foreground"><span>2 h</span><span>Tarif de référence : 30 €/h</span><span>40 h</span></div><div className="flex justify-between text-xs mt-6"><span>Avant crédit d’impôt</span><span>{amount.before} €</span></div><div className="sim-result" aria-live="polite"><div className="text-[11px] text-primary">Après crédit d’impôt 50 %<br /><span className="text-muted-foreground">par mois</span></div><strong className="sim-price">{amount.after} €</strong></div><p className="sim-legal">Exemple indicatif. Crédit d’impôt de 50 % des sommes versées au titre des services à la personne, dans la limite des plafonds en vigueur.</p><Button variant="coral" size="lg" asChild className="w-full"><a href="#devis">Recevoir mon devis <ArrowUpRight /></a></Button></div>;
}
export function Stars() { return <span className="stars" aria-label="5 étoiles">{Array.from({ length: 5 }, (_, i) => <Star key={i} />)}</span>; }
export function Testimonial({ item }: { item: typeof testimonials[number] }) {
  // Ces témoignages sont des exemples rédactionnels, à remplacer par de vrais avis Google avant mise en ligne.
  return <article className="testimonial"><div className="flex items-center justify-between"><Stars /><span className="profile-badge">{item.profile}</span></div><blockquote>« {item.quote} »</blockquote><div className="testimonial-name"><span className="avatar">{item.name.split(' ').map(s => s[0]).join('')}</span><div><strong className="text-primary text-xs">{item.name}</strong><p className="text-[9px] text-muted-foreground">{item.location}</p></div></div></article>;
}
export function Reviews({ index }: { index?: number }) {
  const selected = index === undefined ? testimonials : testimonials.filter((_, i) => i === index);
  return <section className="section"><div className="container-wide"><SectionHeading title="4,9/5 sur Google, 47 avis" eyebrow="LA CONFIANCE SE PARTAGE" center /><div className={index === undefined ? 'service-grid' : 'max-w-xl mx-auto'}>{selected.map(item => <Testimonial key={item.name} item={item} />)}</div><div className="text-center mt-7">{site.google !== 'À COMPLÉTER' ? <a className="inline-flex items-center gap-2 text-primary text-xs font-semibold" href={site.google} rel="noreferrer" target="_blank">Voir tous les avis sur Google <ArrowUpRight className="size-3" /></a> : <span className="text-[10px] text-muted-foreground">Avis rédactionnels · à remplacer par des avis Google vérifiés</span>}</div></div></section>;
}
export function Process({ titles = ['Choisissez votre formule', 'Une équipe salariée intervient', 'Vous suivez, vous êtes serein'], details = ['Estimation rapide en 60 secondes.', 'Formée, assurée, identifiée.', 'Suivi qualité après chaque passage.'] }: { titles?: string[]; details?: string[] }) {
  return <section className="section bg-muted"><div className="container-wide"><SectionHeading title="Comment ça marche" eyebrow="SIMPLE, DU PREMIER AU DERNIER PASSAGE" center /><div className="process-grid">{titles.map((title, i) => <div className="process-step" key={title}><span className="process-number">{i + 1}</span><h3>{title}</h3><p>{details[i]}</p></div>)}</div></div></section>;
}
export function FAQ({ items }: { items: string[][] }) {
  return <section className="section"><div className="container-wide"><SectionHeading title="Vos questions, nos réponses" center /><div className="faq">{items.map(([question, answer]) => <details key={question}><summary>{question}<Plus className="size-4 shrink-0" /></summary><p>{answer}</p></details>)}</div></div></section>;
}
export function WhyCleanBnb() {
  const pillars = [{ Icon: ShieldCheck, title: 'Une équipe salariée et formée', text: 'Nos 8 agents sont salariés, formés à nos protocoles, jamais sous-traités.' }, { Icon: Leaf, title: 'Des produits maîtrisés', text: 'Des produits choisis pour leur efficacité et leur faible impact, adaptés aux logements et aux bureaux.' }, { Icon: CalendarCheck, title: 'Une fiabilité qui se mesure', text: 'Plus de 120 prestations par mois, un suivi après chaque intervention.' }];
  return <section className="section bg-muted"><div className="container-wide"><SectionHeading title="Pourquoi CleanBnb ?" description="Parce que confier ses clés se mérite. Voici ce qu’on met en place pour ça." eyebrow="LE SOIN DU DÉTAIL, LA FORCE D’UNE ÉQUIPE" center /><div className="pillar-grid">{pillars.map(({ Icon, title, text }) => <div key={title}><Icon className="pillar-icon" /><h3>{title}</h3><p>{text}</p></div>)}</div><div className="stats-row">{[['120+', 'prestations/mois'], ['8', 'agents salariés'], ['18 mois', 'd’activité'], ['4,9/5', 'sur Google']].map(([value, label]) => <div key={label}><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>)}</div></div></section>;
}
export function Band({ children }: { children: ReactNode }) { return <section className="section bg-soft"><div className="container-wide">{children}</div></section>; }
