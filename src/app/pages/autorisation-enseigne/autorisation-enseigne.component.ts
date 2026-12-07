import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ETAPES_PARCOURS, PARCOURS_ENSEIGNE, PARCOURS_ENSEIGNE_DEMANDE_URL } from '../../parcours-enseigne.config';

interface Question {
  q: string;
  r: string;
}

/** Page de présentation de notre partenaire Parcours enseigne (autorisation d'enseigne). */
@Component({
  selector: 'app-autorisation-enseigne',
  standalone: true,
  templateUrl: './autorisation-enseigne.component.html',
  styleUrls: ['./autorisation-enseigne.component.scss']
})
export class AutorisationEnseigneComponent {
  readonly etapes = ETAPES_PARCOURS;
  readonly disponible = PARCOURS_ENSEIGNE.disponible;
  readonly demandeUrl = PARCOURS_ENSEIGNE_DEMANDE_URL;
  readonly siteUrl = PARCOURS_ENSEIGNE.url;
  readonly prix = PARCOURS_ENSEIGNE.prix;

  readonly questions: Question[] = [
    {
      q: 'Ai-je besoin d\'une autorisation ?',
      r: 'Le plus souvent, oui : une enseigne demande une autorisation préalable de la mairie dès que la commune a un règlement local de publicité ou que le commerce est dans un secteur protégé. Poser sans autorisation expose à une mise en demeure et à des amendes.'
    },
    {
      q: 'Combien de temps faut-il compter ?',
      r: 'La mairie dispose en général de deux mois après le dépôt d\'un dossier complet, parfois plus dans les secteurs protégés.'
    },
    {
      q: 'Quand se règle la prestation ?',
      r: 'En une seule fois, directement auprès de Parcours enseigne, avant le dépôt du dossier en mairie.'
    },
    {
      q: 'Quel lien avec Signa One ?',
      r: 'Parcours enseigne est notre partenaire pour les démarches. Signa One conçoit, fabrique et pose votre enseigne ; les deux peuvent avancer en parallèle.'
    }
  ];

  constructor(private router: Router) {}

  allerAuDevis() {
    this.router.navigate(['/']).then(() => {
      setTimeout(() => document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    });
  }
}
