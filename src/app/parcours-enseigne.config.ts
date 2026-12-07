/**
 * Réglages du service « Parcours enseigne » présenté sur signaone.fr.
 * Tout ce qui peut encore changer est regroupé ici.
 */
export const PARCOURS_ENSEIGNE = {
  /**
   * La plateforme est-elle ouverte au public ?
   * false : aucun lien vers la plateforme n'est affiché, le site indique « bientôt disponible ».
   * Passer à true (et renseigner l'url définitive) le jour de l'ouverture.
   */
  disponible: false,

  /**
   * Adresse publique de la plateforme Parcours enseigne, à renseigner à l'ouverture.
   * Laissée vide tant que la plateforme n'est qu'en recette, pour ne pas publier l'adresse de test.
   */
  url: '',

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
    titre: 'Demande en ligne',
    texte: 'Vous décrivez votre projet sur la plateforme : adresse, photos de la façade, dimensions et visuel de l\'enseigne.'
  },
  {
    titre: 'Dossier et dépôt en mairie',
    texte: 'Parcours enseigne prépare le CERFA, vérifie le dossier puis le dépose auprès de votre mairie.'
  },
  {
    titre: 'Suivi jusqu\'à la décision',
    texte: 'Demandes de compléments et décision vous sont transmises sur la plateforme, sans déplacement.'
  }
];
