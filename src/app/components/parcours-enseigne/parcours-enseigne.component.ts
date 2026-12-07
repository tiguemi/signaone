import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ETAPES_PARCOURS, PARCOURS_ENSEIGNE, PARCOURS_ENSEIGNE_DEMANDE_URL } from '../../parcours-enseigne.config';

/** Section d'accueil qui présente le service d'autorisation d'enseigne Parcours enseigne. */
@Component({
  selector: 'app-parcours-enseigne',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './parcours-enseigne.component.html',
  styleUrls: ['./parcours-enseigne.component.scss']
})
export class ParcoursEnseigneComponent {
  readonly etapes = ETAPES_PARCOURS;
  readonly demandeUrl = PARCOURS_ENSEIGNE_DEMANDE_URL;
  readonly pageRoute = PARCOURS_ENSEIGNE.pageRoute;
  readonly prix = PARCOURS_ENSEIGNE.prix;
}
