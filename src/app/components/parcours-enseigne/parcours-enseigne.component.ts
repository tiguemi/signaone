import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PARCOURS_ENSEIGNE } from '../../parcours-enseigne.config';

/** Encart partenaire sur l'accueil : renvoie vers Parcours enseigne pour l'autorisation d'enseigne. */
@Component({
  selector: 'app-parcours-enseigne',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './parcours-enseigne.component.html',
  styleUrls: ['./parcours-enseigne.component.scss']
})
export class ParcoursEnseigneComponent {
  readonly disponible = PARCOURS_ENSEIGNE.disponible;
  readonly siteUrl = PARCOURS_ENSEIGNE.url;
  readonly pageRoute = PARCOURS_ENSEIGNE.pageRoute;
}
