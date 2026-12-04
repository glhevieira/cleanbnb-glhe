import { site } from '@/config/site';
export const legalContent = {
  'mentions-legales': { title: 'Mentions légales', sections: [
    ['Éditeur du site', `Nom commercial : ${site.name}. Raison sociale : ${site.raisonSociale}. Forme juridique et capital social : À COMPLÉTER. SIRET : ${site.siret}. RCS et numéro de TVA : À COMPLÉTER. Adresse : ${site.adresse}.`],
    ['Contact', `Téléphone : ${site.telephone}. Email : ${site.email}. Directeur de la publication : À COMPLÉTER.`],
    ['Hébergement', `Hébergeur : ${site.hebergeur}. Raison sociale, adresse et coordonnées de l’hébergeur : À COMPLÉTER.`],
    ['Activité et assurances', 'Informations sur l’assurance RC Pro (assureur, numéro de police, périmètre) : À COMPLÉTER. Déclaration services à la personne et conditions d’éligibilité au crédit d’impôt : À COMPLÉTER.'],
    ['Propriété intellectuelle', 'Titularité des contenus, droits d’utilisation des images et conditions de reproduction : À COMPLÉTER.'],
    ['Responsabilité et droit applicable', 'Conditions de responsabilité, droit applicable et juridiction compétente : À COMPLÉTER, à valider avant publication.'],
  ] },
  confidentialite: { title: 'Politique de confidentialité', sections: [
    ['Responsable du traitement', `Raison sociale : ${site.raisonSociale}. Adresse : ${site.adresse}. DPO ou contact RGPD : ${site.contactRgpd}.`],
    ['Données concernées', 'Le formulaire prévoit : profil client, code postal, besoin, nombre de logements ou surface, fréquence, prénom, téléphone et email. La page source, les paramètres UTM et la date de la demande accompagnent le formulaire lors d’un envoi. En mode local, aucune demande n’est transmise ni enregistrée.'],
    ['Finalités et bases légales', 'Réponse aux demandes de devis. Base légale et éventuelles finalités supplémentaires : À COMPLÉTER, à valider avant activation du formulaire.'],
    ['Destinataires et sous-traitants', 'Destinataires autorisés, prestataires de traitement et éventuels transferts hors Union européenne : À COMPLÉTER après choix du service de réception.'],
    ['Durée de conservation', 'Durées de conservation des demandes et critères de suppression : À COMPLÉTER.'],
    ['Vos droits', 'Modalités d’exercice des droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité, retrait du consentement et réclamation auprès de la CNIL : À COMPLÉTER. Contact : À COMPLÉTER.'],
    ['Cookies et mesure d’audience', 'Aucun outil de mesure d’audience n’est activé à ce stade. Liste des cookies, finalités, durées et gestion du consentement : À COMPLÉTER avant ajout de GA4 ou Google Ads.'],
    ['Sécurité et mises à jour', 'Mesures de sécurité et date de mise à jour de cette politique : À COMPLÉTER.'],
  ] },
  cgv: { title: 'Conditions générales de vente', sections: [
    ['Prestataire et champ d’application', `Raison sociale : ${site.raisonSociale}. SIRET : ${site.siret}. Adresse : ${site.adresse}. Champ d’application selon le profil client : À COMPLÉTER.`],
    ['Prestations proposées', 'Ménage entre deux locations, gestion du linge, accueil des voyageurs, nettoyage de bureaux et ménage à domicile. Périmètre exact, exclusions et conditions d’intervention : À COMPLÉTER dans le devis.'],
    ['Devis et formation du contrat', 'Modalités de demande, validité du devis, acceptation et formation du contrat : À COMPLÉTER.'],
    ['Prix et fiscalité', 'Tarif de référence pour les particuliers : 30 €/h avant crédit d’impôt. Éligibilité, plafonds, taxes applicables et tarifs des autres prestations : À COMPLÉTER.'],
    ['Paiement et facturation', 'Moyens et délais de paiement, facturation et éventuelles pénalités : À COMPLÉTER.'],
    ['Organisation des interventions', 'Accès aux lieux, remise des clés, obligations réciproques, fourniture des produits et suivi qualité : À COMPLÉTER.'],
    ['Modification, annulation et rétractation', 'Conditions de modification et d’annulation, droit de rétractation et modalités de son exercice : À COMPLÉTER. Aucun dépôt ni frais d’annulation n’est défini à ce stade.'],
    ['Assurance et responsabilité', 'Coordonnées de l’assureur RC Pro, garanties, modalités de déclaration d’un dommage et limites légales de responsabilité : À COMPLÉTER.'],
    ['Réclamations et médiation', 'Contact réclamations, médiateur de la consommation, coordonnées et modalités de recours : À COMPLÉTER.'],
    ['Données personnelles et droit applicable', 'Référence à la politique de confidentialité. Droit applicable et règlement des litiges : À COMPLÉTER, à valider avant publication.'],
  ] },
};
export function LegalPage({ kind }: { kind: keyof typeof legalContent }) {
  const data = legalContent[kind];
  return <div className="container-wide"><article className="legal"><div className="eyebrow">CleanBnb Conciergerie</div><h1>{data.title}</h1><p className="border-l-2 border-secondary pl-4 text-muted-foreground">Document à compléter et à valider avant mise en ligne.</p>{data.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}</article></div>;
}
