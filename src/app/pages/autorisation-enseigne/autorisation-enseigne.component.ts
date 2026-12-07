import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ETAPES_PARCOURS, PARCOURS_ENSEIGNE, PARCOURS_ENSEIGNE_DEMANDE_URL } from '../../parcours-enseigne.config';

interface Question {
  q: string;
  r: string;
}

/** Page de présentation du service Parcours enseigne (autorisation d'enseigne en ligne). */
@Component({
  selector: 'app-autorisation-enseigne',
  standalone: true,
  templateUrl: './autorisation-enseigne.component.html',
  styleUrls: ['./autorisation-enseigne.component.scss']
})
export class AutorisationEnseigneComponent {
  readonly etapes = ETAPES_PARCOURS;
  readonly demandeUrl = PARCOURS_ENSEIGNE_DEMANDE_URL;
  readonly prix = PARCOURS_ENSEIGNE.prix;

  readonly inclus = [
    'Vérification de votre projet au regard des règles locales',
    'CERFA n° 14798 pré-rempli et pièces jointes contrôlées',
    'Dépôt du dossier en mairie par un agent Parcours enseigne',
    'Réponses aux demandes de compléments de la mairie',
    'Suivi en ligne et notification de la décision'
  ];

  readonly aPreparer = [
    'L\'adresse exacte du commerce',
    'Une ou deux photos de la façade actuelle',
    'Les dimensions de l\'enseigne et son emplacement',
    'Un visuel ou une maquette de l\'enseigne',
    'L\'accord du propriétaire si vous êtes locataire'
  ];

  readonly questions: Question[] = [
    {
      q: 'Ai-je vraiment besoin d\'une autorisation ?',
      r: 'Dans la plupart des cas, oui : une enseigne nécessite une autorisation préalable de la mairie dès que la commune a un règlement local de publicité, ou que le commerce se trouve dans un secteur protégé (monument historique, site classé…). Poser une enseigne sans autorisation expose à une mise en demeure et à des amendes. En cas de doute, nous vérifions pour vous.'
    },
    {
      q: 'Combien de temps faut-il compter ?',
      r: 'La mairie dispose en général de deux mois après le dépôt d\'un dossier complet pour répondre, parfois plus dans les secteurs protégés. Un dossier bien préparé dès le départ évite les allers-retours qui rallongent ce délai.'
    },
    {
      q: 'Dois-je me déplacer en mairie ?',
      r: 'Non. Notre agent dépose le dossier pour vous et fait le lien avec le service urbanisme. Vous suivez l\'avancement et répondez aux éventuelles demandes de compléments directement sur la plateforme.'
    },
    {
      q: 'Et si ma commune utilise déjà Parcours enseigne ?',
      r: 'Le dossier lui est alors transmis directement en ligne, sans dépôt papier. Pour vous, rien ne change : même demande, même suivi.'
    },
    {
      q: 'Faut-il faire fabriquer l\'enseigne par Signa One ?',
      r: 'Ce n\'est pas obligatoire, mais c\'est plus simple : nous préparons le visuel et les dimensions du dossier à partir de votre projet, puis nous fabriquons et posons l\'enseigne une fois l\'autorisation obtenue.'
    }
  ];

  constructor(private router: Router) {}

  allerAuDevis() {
    this.router.navigate(['/']).then(() => {
      setTimeout(() => document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    });
  }
}
