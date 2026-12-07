/**
 * Réglages du service « Parcours enseigne » présenté sur signaone.fr.
 * Tout ce qui peut encore changer est regroupé ici.
 */
export const PARCOURS_ENSEIGNE = {
  /**
   * Adresse publique de la plateforme Parcours enseigne.
   * Provisoire : environnement de recette Railway, à remplacer par l'adresse définitive.
   */
  url: 'https://web-production-c79a4.up.railway.app',

  /** Chemin de l'espace commerçant, où le client démarre sa demande. */
  demandePath: '/merchant',

  /**
   * Tarif affiché sur le site, par exemple '299 € HT'.
   * Laisser à null tant qu'il n'est pas décidé : aucun prix n'est alors affiché.
   */
  prix: null as string | null,

  /** Route de la page de présentation sur signaone.fr. */
  pageRoute: '/autorisation-enseigne'
};

export const PARCOURS_ENSEIGNE_DEMANDE_URL = PARCOURS_ENSEIGNE.url + PARCOURS_ENSEIGNE.demandePath;

/** Les étapes du service, partagées par la section d'accueil et la page dédiée. */
export interface EtapeParcours {
  titre: string;
  texte: string;
}

export const ETAPES_PARCOURS: EtapeParcours[] = [
  {
    titre: 'Vous décrivez votre projet en ligne',
    texte: 'Adresse, photos de la façade, dimensions et visuel de l\'enseigne : la plateforme vous guide pièce par pièce.'
  },
  {
    titre: 'Nous préparons le dossier',
    texte: 'Le CERFA est pré-rempli à partir de vos réponses et le dossier est vérifié avant le dépôt pour éviter les refus évitables.'
  },
  {
    titre: 'Nous déposons en mairie',
    texte: 'Un agent Parcours enseigne dépose le dossier auprès de votre mairie. Si votre commune est raccordée à la plateforme, elle le reçoit directement en ligne.'
  },
  {
    titre: 'Vous suivez tout sur la plateforme',
    texte: 'Demande de compléments, avancement, décision : vous êtes prévenu et vous répondez au même endroit, sans vous déplacer.'
  }
];
