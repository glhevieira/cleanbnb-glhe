import { leadSchema, type Lead } from './lead-schema';
export async function submitLead(input: Lead) {
  const payload = leadSchema.parse(input);
  // Brancher le webhook Make/Zapier/n8n ici. Le destinataire doit aussi valider le payload côté serveur.
  const configured = import.meta.env['VITE_LEAD_WEBHOOK_URL'];
  // Mode de démonstration local demandé : aucune donnée n’est stockée ni transmise.
  if (!configured) return { delivered: false as const };
  const url = new URL(String(configured));
  if (url.protocol !== 'https:') throw new Error('L’envoi des devis n’est pas encore activé.');
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('Votre demande n’a pas pu être envoyée. Veuillez réessayer.');
  // Brancher ici GA4 / conversion Google Ads. Aucun événement avant confirmation du webhook.
  const analyticsWindow = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];
  analyticsWindow.dataLayer.push({ event: 'generate_lead', profil: payload.profil });
  return { delivered: true as const };
}
