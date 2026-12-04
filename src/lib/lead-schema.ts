import { z } from 'zod';
import { needs, profiles } from '@/config/site';
export const postalMessage = 'Nous intervenons à Paris et en Île-de-France (75, 77, 78, 91, 92, 93, 94, 95).';
export const leadSchema = z.object({
  profil: z.enum(profiles),
  codePostal: z.string().regex(/^(75|77|78|91|92|93|94|95)\d{3}$/, postalMessage),
  besoin: z.string().min(1, 'Choisissez votre besoin.').max(100),
  logements: z.number().int().min(1).max(1000).optional(),
  surface: z.number().min(1).max(100000).optional(),
  frequence: z.enum(['À chaque rotation', 'Chaque semaine', 'Plusieurs fois par semaine', 'Chaque mois', 'Ponctuellement', 'À définir']),
  prenom: z.string().trim().min(1, 'Indiquez votre prénom.').max(100),
  telephone: z.string().trim().regex(/^(?:0|\+33[ .-]?|0033[ .-]?)[1-9](?:[ .-]?\d{2}){4}$/, 'Indiquez un numéro de téléphone français valide.'),
  email: z.email('Indiquez une adresse email valide.').max(255),
  consentement: z.literal(true, { error: 'Votre consentement est nécessaire.' }),
  website: z.string().max(0, 'Demande non valide.'),
  source: z.string().max(200),
  utm: z.record(z.string().regex(/^utm_(source|medium|campaign|term|content)$/), z.string().max(200)),
  date: z.iso.datetime(),
}).superRefine((data, ctx) => {
  if (!needs[data.profil].includes(data.besoin)) ctx.addIssue({ code: 'custom', path: ['besoin'], message: 'Choisissez un besoin correspondant à votre profil.' });
  if (data.profil === 'airbnb' && !data.logements) ctx.addIssue({ code: 'custom', path: ['logements'], message: 'Indiquez le nombre de logements.' });
  if (data.profil === 'entreprise' && !data.surface) ctx.addIssue({ code: 'custom', path: ['surface'], message: 'Indiquez la surface approximative.' });
});
export type Lead = z.infer<typeof leadSchema>;
export function calculateTaxCredit(hours: number) {
  if (!Number.isInteger(hours) || hours < 2 || hours > 40) throw new Error('Heures hors limites.');
  return { before: hours * 30, after: hours * 30 * 0.5 };
}
