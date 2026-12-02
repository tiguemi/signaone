import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SignaletiqueItem {
  title: string;
  description: string;
  /** Tracés SVG (viewBox 24x24) du pictogramme. */
  icon: string[];
  details: string[];
}

@Component({
  selector: 'app-signaletique',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './signaletique.component.html',
  styleUrls: ['./signaletique.component.scss']
})
export class SignaletiqueComponent {
  items: SignaletiqueItem[] = [
    {
      title: 'Signalétique intérieure',
      description: 'Guidez et informez vos clients à l\'intérieur de vos espaces avec des solutions adaptées.',
      icon: ['M3 4h18v8H3z', 'M7 8h7', 'M12 6l2 2-2 2', 'M12 12v9', 'M8 21h8'],
      details: ['Plans d\'évacuation', 'Panneaux directionnels', 'Plaques de portes', 'Signalétique PMR']
    },
    {
      title: 'Signalétique extérieure',
      description: 'Rendez votre établissement visible et identifiable depuis la rue avec des supports durables.',
      icon: ['M8 2h8v16H8z', 'M10.5 6h3', 'M10.5 9.5h3', 'M10.5 13h3', 'M12 18v3', 'M6 21h12'],
      details: ['Totems et pylônes', 'Panneaux de façade', 'Drapeaux et oriflammes', 'Enseignes murales']
    },
    {
      title: 'Signalétique événementielle',
      description: 'Communiquez efficacement lors de vos salons, conférences et événements d\'entreprise.',
      icon: ['M6 2.5h12', 'M7 2.5v15.5h10V2.5', 'M9.5 7h5', 'M9.5 10.5h3.5', 'M5 21.5h14', 'M12 18v3.5'],
      details: ['Roll-up et kakémonos', 'Stands d\'exposition', 'Banderoles', 'Affichage temporaire']
    },
    {
      title: 'Signalétique de sécurité',
      description: 'Assurez la conformité réglementaire et la sécurité de vos locaux avec des panneaux certifiés.',
      icon: ['M12 3 2 20.5h20L12 3z', 'M12 10v4.5', 'M12 17.5h.01'],
      details: ['Issues de secours', 'Consignes de sécurité', 'Extincteurs et RIA', 'Marquage au sol']
    }
  ];
}
