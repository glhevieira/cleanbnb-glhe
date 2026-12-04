import { useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, CheckCircle2, Loader2, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profileLabels, profiles, needs, type Profile } from '@/config/site';
import { leadSchema } from '@/lib/lead-schema';
import { submitLead } from '@/lib/leads';
import { profileIcons, SectionHeading } from './shared';
export function LeadForm({ initialProfile = 'airbnb' }: { initialProfile?: Profile }) {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<'local' | 'delivered' | null>(null);
  const [error, setError] = useState('');
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (loading) return;
    const form = event.currentTarget; const values = new FormData(form);
    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) { const value = params.get(key); if (value) utm[key] = value.slice(0, 200); }
    const payload = {
      profil: profile, codePostal: String(values.get('codePostal') ?? '').trim(), besoin: String(values.get('besoin') ?? ''),
      ...(profile === 'airbnb' ? { logements: Number(values.get('logements')) } : {}),
      ...(profile === 'entreprise' ? { surface: Number(values.get('surface')) } : {}),
      frequence: String(values.get('frequence') ?? ''), prenom: String(values.get('prenom') ?? ''), telephone: String(values.get('telephone') ?? ''), email: String(values.get('email') ?? '').trim(), consentement: values.get('consentement') === 'on', website: String(values.get('website') ?? ''), source: window.location.pathname, utm, date: new Date().toISOString(),
    };
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach(issue => { const key = String(issue.path[0]); next[key] ??= issue.message; });
      setErrors(next); setError('Veuillez vérifier les champs indiqués.');
      const first = parsed.error.issues[0]?.path[0]; if (first) { const field = form.elements.namedItem(String(first)); if (field instanceof HTMLElement) field.focus(); }
      return;
    }
    setErrors({}); setError(''); setLoading(true);
    try { const response = await submitLead(parsed.data); setResult(response.delivered ? 'delivered' : 'local'); }
    catch { setError('Votre demande n’a pas pu être envoyée. Veuillez réessayer.'); }
    finally { setLoading(false); }
  }
  if (result) return <div className="form-success" role="status"><CheckCircle2 /><h3 className="text-primary-foreground text-2xl">{result === 'delivered' ? 'Merci ! Nous vous recontactons très vite.' : 'Votre demande est prête.'}</h3>{result === 'local' && <p className="mt-4 text-on-dark-muted text-sm">Mode local : vos informations ont été validées, mais aucune demande n’a été envoyée ni enregistrée. L’envoi sera disponible après la configuration du webhook.</p>}<Button variant="outline" className="mt-6" onClick={() => setResult(null)}>Revenir au formulaire</Button></div>;
  function fieldError(name: string) { return errors[name] ? <span className="field-error" id={`${name}-error`}>{errors[name]}</span> : null; }
  const descriptions = (name: string) => errors[name] ? { 'aria-invalid': true as const, 'aria-describedby': `${name}-error` } : {};
  return <form className="lead-form" onSubmit={handleSubmit} noValidate>
    <fieldset disabled={loading}><legend className="form-label">Vous êtes… *</legend><div className="form-profile">{profiles.map(value => { const Icon = profileIcons[value]; return <label className="profile-option" key={value}><input type="radio" name="profil" value={value} checked={profile === value} onChange={() => { setProfile(value); setErrors({}); }} /><Icon className="size-5" /><span>{profileLabels[value]}</span></label>; })}</div>
    <div className="form-grid"><div className="form-field"><label htmlFor="codePostal">Code postal *</label><input id="codePostal" name="codePostal" placeholder="75011" inputMode="numeric" autoComplete="postal-code" maxLength={5} required {...descriptions('codePostal')} />{fieldError('codePostal')}</div>
    <div className="form-field"><label htmlFor="besoin">Besoin principal *</label><select key={profile} id="besoin" name="besoin" required {...descriptions('besoin')}><option value="">Choisissez votre besoin</option>{needs[profile].map(need => <option key={need}>{need}</option>)}</select>{fieldError('besoin')}</div>
    {profile === 'airbnb' && <div className="form-field"><label htmlFor="logements">Nombre de logements *</label><input id="logements" name="logements" type="number" min="1" max="1000" defaultValue="1" required {...descriptions('logements')} />{fieldError('logements')}</div>}
    {profile === 'entreprise' && <div className="form-field"><label htmlFor="surface">Surface approximative (m²) *</label><input id="surface" name="surface" type="number" min="1" max="100000" placeholder="100" required {...descriptions('surface')} />{fieldError('surface')}</div>}
    <div className="form-field"><label htmlFor="frequence">Fréquence souhaitée *</label><select id="frequence" name="frequence" required {...descriptions('frequence')}><option value="">Choisissez votre fréquence</option>{['À chaque rotation', 'Chaque semaine', 'Plusieurs fois par semaine', 'Chaque mois', 'Ponctuellement', 'À définir'].map(value => <option key={value}>{value}</option>)}</select>{fieldError('frequence')}</div>
    <div className="form-field"><label htmlFor="prenom">Prénom *</label><input id="prenom" name="prenom" autoComplete="given-name" placeholder="Votre prénom" maxLength={100} required {...descriptions('prenom')} />{fieldError('prenom')}</div>
    <div className="form-field"><label htmlFor="telephone">Téléphone *</label><input id="telephone" name="telephone" type="tel" autoComplete="tel" placeholder="06 12 34 56 78" maxLength={20} required {...descriptions('telephone')} />{fieldError('telephone')}</div>
    <div className="form-field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.fr" maxLength={255} required {...descriptions('email')} />{fieldError('email')}</div></div>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Site internet</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <label className="form-consent"><input type="checkbox" name="consentement" required {...descriptions('consentement')} /><span>J’accepte que mes informations soient utilisées pour répondre à ma demande de devis. <Link to="/confidentialite" className="underline">Politique de confidentialité</Link> *</span></label>{fieldError('consentement')}
    <div className="flex flex-wrap items-center justify-between gap-4"><span className="flex items-center gap-2 text-[10px] text-on-dark-muted"><LockKeyhole className="size-3" />Mode local · aucune donnée transmise</span><Button variant="coral" size="lg" type="submit" disabled={loading}>{loading ? <><Loader2 className="animate-spin" />Validation en cours…</> : <>Recevoir mon devis <ArrowUpRight /></>}</Button></div>
    </fieldset><p role="alert" aria-live="polite" className="field-error mt-4">{error}</p>
  </form>;
}
export function LeadSection({ profile }: { profile?: Profile }) {
  return <section className="lead-section" id="devis"><div className="container-wide"><SectionHeading title="Votre devis en 60 secondes" description="Dites-nous qui vous êtes et ce dont vous avez besoin, on vous recontacte." center /><LeadForm key={profile ?? 'airbnb'} {...(profile ? { initialProfile: profile } : {})} /></div></section>;
}
