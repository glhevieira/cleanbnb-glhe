import { site } from '@/config/site';
export function pageHead(title: string, description: string, path: string) {
  return {
    meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: path }, { name: 'twitter:card', content: 'summary_large_image' }],
    links: [{ rel: 'canonical', href: path }],
  };
}
export const businessSchema = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: site.name, areaServed: site.zone, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Services de ménage', itemListElement: ['Ménage Airbnb et gestion du linge', 'Nettoyage de bureaux', 'Ménage à domicile'].map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) } };
