import { describe, expect, it, vi, afterEach } from 'vitest';
import { calculateTaxCredit, leadSchema } from '@/lib/lead-schema';
import { validateProfileSearch } from '@/lib/search';
import { submitLead } from '@/lib/leads';
const lead = { profil: 'airbnb', codePostal: '75011', besoin: 'Ménage entre deux séjours', logements: 1, frequence: 'À chaque rotation', prenom: 'Test', telephone: '06 12 34 56 78', email: 'test@example.com', consentement: true, website: '', source: '/', utm: {}, date: '2026-12-04T12:40:00.000Z' };
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
describe('Mode local demandé', () => {
  it('ne transmet aucune demande sans webhook', async () => {
    vi.stubEnv('VITE_LEAD_WEBHOOK_URL', '');
    const request = vi.fn(); vi.stubGlobal('fetch', request);
    expect(await submitLead(leadSchema.parse(lead))).toEqual({ delivered: false });
    expect(request).not.toHaveBeenCalled();
  });
});
describe('Tarif et crédit d’impôt', () => {
  it('applique 30 €/h avant crédit', () => expect(calculateTaxCredit(8).before).toBe(240));
  it('applique le crédit de 50 % : 15 €/h', () => expect(calculateTaxCredit(8).after).toBe(120));
  it('accepte au minimum 2 heures', () => expect(calculateTaxCredit(2)).toEqual({ before: 60, after: 30 }));
  it('accepte au maximum 40 heures', () => expect(calculateTaxCredit(40)).toEqual({ before: 1200, after: 600 }));
  it('refuse moins de 2 heures', () => expect(() => calculateTaxCredit(1)).toThrow());
  it('refuse plus de 40 heures', () => expect(() => calculateTaxCredit(41)).toThrow());
});
describe('Demande de devis', () => {
  it.each(['75','77','78','91','92','93','94','95'])('accepte le département %s', prefix => expect(leadSchema.safeParse({ ...lead, codePostal: `${prefix}001` }).success).toBe(true));
  it('refuse un code postal hors Île-de-France', () => expect(leadSchema.safeParse({ ...lead, codePostal: '69001' }).success).toBe(false));
  it('exige exactement cinq chiffres', () => expect(leadSchema.safeParse({ ...lead, codePostal: '7501' }).success).toBe(false));
  it('exige le consentement', () => expect(leadSchema.safeParse({ ...lead, consentement: false }).success).toBe(false));
  it('refuse un honeypot rempli', () => expect(leadSchema.safeParse({ ...lead, website: 'spam' }).success).toBe(false));
  it('exige un téléphone français', () => expect(leadSchema.safeParse({ ...lead, telephone: '123' }).success).toBe(false));
  it('accepte +33', () => expect(leadSchema.safeParse({ ...lead, telephone: '+33 6 12 34 56 78' }).success).toBe(true));
  it('exige un email valide', () => expect(leadSchema.safeParse({ ...lead, email: 'test' }).success).toBe(false));
  it('exige le nombre de logements pour un hôte', () => expect(leadSchema.safeParse({ ...lead, logements: undefined }).success).toBe(false));
  it('exige la surface pour une entreprise', () => expect(leadSchema.safeParse({ ...lead, profil: 'entreprise', besoin: 'Nettoyage régulier de bureaux' }).success).toBe(false));
  it('refuse un besoin incompatible avec le profil', () => expect(leadSchema.safeParse({ ...lead, besoin: 'Ménage régulier' }).success).toBe(false));
  it.each(['airbnb','entreprise','particulier'])('lit le profil %s depuis l’URL', profil => expect(validateProfileSearch({ profil })).toEqual({ profil }));
  it('ignore un profil inconnu', () => expect(validateProfileSearch({ profil: 'inconnu' })).toEqual({}));
});
