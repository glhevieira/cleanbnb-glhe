export const site = {
  name: 'CleanBnb Conciergerie', telephone: 'À COMPLÉTER', email: 'À COMPLÉTER',
  adresse: 'À COMPLÉTER', raisonSociale: 'À COMPLÉTER', siret: 'À COMPLÉTER',
  google: 'À COMPLÉTER', instagram: 'À COMPLÉTER', hebergeur: 'À COMPLÉTER',
  contactRgpd: 'À COMPLÉTER', note: '4,9', avis: 47, zone: 'Paris & Île-de-France',
} as const;
export const profiles = ['airbnb', 'entreprise', 'particulier'] as const;
export type Profile = typeof profiles[number];
export const profileLabels: Record<Profile, string> = { airbnb: 'Hôte Airbnb', entreprise: 'Entreprise', particulier: 'Particulier' };
export const needs: Record<Profile, string[]> = {
  airbnb: ['Ménage entre deux séjours', 'Gestion du linge', 'Check-in et accueil', 'Formule complète'],
  entreprise: ['Nettoyage régulier de bureaux', 'Remise en état', 'Prestation ponctuelle'],
  particulier: ['Ménage régulier', 'Grand ménage ponctuel', 'Autre'],
};
export const services = [
  { profile: 'airbnb' as const, path: '/airbnb' as const, title: 'Hôtes Airbnb', description: 'Ménage entre deux locations, gestion du linge, accueil des voyageurs 7j/7. Votre note reste haute, vos soirées vous appartiennent.', cta: "Voir l’offre Airbnb", eyebrow: 'ENTRE DEUX SÉJOURS' },
  { profile: 'entreprise' as const, path: '/entreprises' as const, title: 'Entreprises & bureaux', description: 'Une équipe dédiée et stable, une hygiène régulière, une seule facture par mois. Fini le turnover des prestataires.', cta: "Voir l’offre entreprises", eyebrow: 'DES BUREAUX IMPECCABLES' },
  { profile: 'particulier' as const, path: '/particuliers' as const, title: 'Particuliers', description: 'Du ménage chez vous, en confiance : intervenants salariés, déclarés et assurés RC Pro. À 30 €/h, vous payez 15 €/h après crédit d’impôt.', cta: "Voir l’offre particuliers", eyebrow: 'LA CONFIANCE, CHEZ VOUS' },
];
// Ces témoignages sont des exemples rédactionnels, à remplacer par de vrais avis Google avant mise en ligne.
export const testimonials = [
  { name: 'Camille D.', profile: 'Hôte Airbnb', location: 'Paris 11e', quote: 'Entre deux réservations de quelques heures, tout est prêt à temps. Mes avis voyageurs parlent de propreté, plus de linge oublié.' },
  { name: 'Julien M.', profile: 'Entreprise', location: 'PME, Boulogne-Billancourt', quote: "Ce sont les mêmes personnes chaque semaine. On n’a plus à réexpliquer, et une seule facture en fin de mois." },
  { name: 'Sophie L.', profile: 'Particulier', location: 'Versailles', quote: "J’avais peur de laisser quelqu’un seul chez moi. Savoir qu’elle est salariée et assurée a tout changé." },
];
export const landingContent = {
  airbnb: {
    title: 'Conciergerie Airbnb à Paris | Ménage & linge entre deux séjours – CleanBnb',
    h1: 'Conciergerie Airbnb à Paris : le ménage entre deux séjours, sans y penser.',
    subtitle: 'Ménage, linge et accueil des voyageurs 7j/7. Vous protégez votre note, on s’occupe du reste.',
    benefits: [['Zéro stress sur la note voyageurs', 'Protocoles de ménage identiques à chaque rotation.'], ['Linge géré de bout en bout', 'Changement, lavage, remise en place.'], ['Check-in et accueil 7j/7', 'Accueil des voyageurs, remise des clés.']],
    steps: ['Choisissez votre formule', 'Une équipe salariée intervient', 'Vous suivez, vous êtes serein'],
    stepDetails: ['Ménage, linge et accueil des voyageurs.', 'Formée, assurée, identifiée.', 'Suivi qualité après chaque passage.'],
    faq: [["Intervenez-vous le jour même d’un départ voyageur ?", 'Oui, nos rotations se calent sur vos heures de check-out et de check-in : indiquez-nous vos créneaux dans le formulaire.'], ['Qui gère le linge ?', 'Nous : changement, lavage et remise en place, selon la formule choisie.'], ['Vos agents sont-ils assurés ?', 'Oui. Ce sont des salariés couverts par notre assurance RC Pro.']],
    testimonial: 0,
  },
  entreprise: {
    title: 'Nettoyage de bureaux en Île-de-France | Équipe dédiée – CleanBnb',
    h1: 'Nettoyage de bureaux en Île-de-France par une équipe dédiée et stable.',
    subtitle: 'Les mêmes agents, des passages réguliers, une seule facture mensuelle.',
    benefits: [['Une équipe stable, sans turnover', ''], ['Hygiène régulière, selon votre rythme', ''], ['Facturation mensuelle centralisée', '']],
    steps: ['Choisissez votre formule', 'Une équipe salariée intervient', 'Vous suivez, vous êtes serein'],
    stepDetails: ['Des passages réguliers, selon votre rythme.', 'Une équipe dédiée et stable.', 'Une seule facture mensuelle.'],
    faq: [["Peut-on intervenir en dehors des heures d’ouverture ?", 'Oui, tôt le matin ou en soirée, selon vos horaires.'], ['Combien de personnes interviennent chez nous ?', 'Une équipe dédiée, constante d’une semaine à l’autre.'], ['Comment est facturé le service ?', 'Une facture mensuelle unique, quel que soit le nombre de passages.']],
    testimonial: 1,
  },
  particulier: {
    title: 'Femme de ménage à domicile à Paris | Crédit d’impôt 50 % – CleanBnb',
    h1: 'Femme de ménage à domicile à Paris : salariée, assurée, et 50 % remboursés en crédit d’impôt.',
    subtitle: 'À 30 €/h, vous payez 15 €/h après crédit d’impôt. Intervenants déclarés, assurés RC Pro.',
    benefits: [['Des intervenants salariés et déclarés', ''], ['Assurance RC Pro sur chaque intervention', ''], ['30 €/h devient 15 €/h', '']],
    steps: ['Choisissez votre formule', 'Une équipe salariée intervient', 'Vous suivez, vous êtes serein'],
    stepDetails: ['Ménage régulier ou grand ménage ponctuel.', 'Salariée, déclarée, assurée RC Pro.', 'Suivi qualité après chaque passage.'],
    faq: [["Comment fonctionne le crédit d’impôt de 50 % ?", 'Vous avancez le montant de la prestation puis bénéficiez d’un crédit d’impôt de 50 % des sommes versées, dans la limite des plafonds en vigueur.'], ['Suis-je protégé en cas de casse ?', 'Oui, nos interventions sont couvertes par notre assurance RC Pro.'], ['Aurai-je toujours la même personne ?', 'Nous veillons à la continuité de l’intervenant pour que la confiance s’installe.']],
    testimonial: 2,
  },
};
