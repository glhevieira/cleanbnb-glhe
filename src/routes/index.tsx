import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Users, BadgeCheck } from "lucide-react";
import { Hero, TrustBar, SectionHeading, ServiceCard, WhyCleanBnb, TaxCreditSimulator, Reviews, Process, Band } from "@/components/cleanbnb/shared";
import { LeadSection } from "@/components/cleanbnb/lead-form";
import { services } from "@/config/site";
import { pageHead, businessSchema } from "@/lib/seo";
import { validateProfileSearch } from "@/lib/search";
export const Route = createFileRoute("/")({
  component: Index,
  validateSearch: validateProfileSearch,
  head: () => ({ ...pageHead("CleanBnb Conciergerie | Ménage à Paris & Île-de-France", "Hôtes Airbnb, entreprises et particuliers : une équipe salariée et assurée pour un ménage impeccable à Paris et en Île-de-France. Devis en 60 secondes.", "/"), scripts: [{ type: "application/ld+json", children: JSON.stringify(businessSchema) }] }),
});
function Index() {
  const { profil } = Route.useSearch();
  return <><Hero home /><TrustBar /><section className="section" id="parcours"><div className="container-wide"><SectionHeading title="Quel est votre besoin ?" eyebrow="À CHAQUE BESOIN, SON PARCOURS" center /><div className="service-grid">{services.map(service => <ServiceCard key={service.profile} service={service} />)}</div></div></section><WhyCleanBnb /><Band><div className="confidence-grid"><div><SectionHeading title="Laisser entrer quelqu’un chez soi, ça se prépare." eyebrow="LA SÉRÉNITÉ, SANS COMPROMIS" /><div className="guarantee"><ShieldCheck /><p><strong>Assurance RC Pro :</strong> chaque intervention est couverte.</p></div><div className="guarantee"><Users /><p><strong>Zéro travail dissimulé :</strong> intervenants salariés, déclarés, identifiés.</p></div><div className="guarantee"><BadgeCheck /><p><strong>Zéro sous-traitance sauvage :</strong> ce sont toujours nos équipes.</p></div></div><TaxCreditSimulator /></div></Band><Reviews /><Process /><LeadSection {...(profil ? { profile: profil } : {})} /></>;
}
