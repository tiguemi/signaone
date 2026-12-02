import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  title: string;
  description: string;
  /** Tracés SVG (viewBox 24x24) du pictogramme. */
  icon: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services: Service[] = [
    {
      title: 'Enseignes lumineuses',
      description: 'Enseignes LED sur mesure pour maximiser votre visibilité jour et nuit',
      icon: ['M9 18h6', 'M10 21.5h4', 'M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.6V17h6v-1.1c0-.6.3-1.2.8-1.6A6.5 6.5 0 0 0 12 2.5z', 'M12 6.5v3', 'M10.5 8h3']
    },
    {
      title: 'Signalétique intérieure',
      description: 'Solutions de signalétique pour guider et informer vos visiteurs',
      icon: ['M3 21h18', 'M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21', 'M8.5 7h7v3.5h-7z', 'M10 21v-5h4v5', 'M13.2 18.5h.01']
    },
    {
      title: 'Habillage de façade',
      description: 'Transformez votre façade en véritable support de communication',
      icon: ['M2.5 3.5h19v5h-19z', 'M4 8.5V21h16V8.5', 'M9.5 21v-6h5v6', 'M6 6h5', 'M2 21h20']
    },
    {
      title: 'Marquage véhicule',
      description: 'Transformez vos véhicules en supports publicitaires mobiles',
      icon: ['M14 17V6H3a1 1 0 0 0-1 1v10h2', 'M14 9h4l3.5 4V17h-2', 'M9 17h6', 'M4.5 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0', 'M15 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0', 'M5 10h6']
    },
    {
      title: 'Panneaux publicitaires',
      description: 'Création de panneaux impactants pour votre communication extérieure',
      icon: ['M2.5 4h19v11h-19z', 'M7 15v6', 'M17 15v6', 'M6 8h8', 'M6 11h5']
    },
    {
      title: 'Lettrage découpé',
      description: 'Lettres et logos découpés pour un rendu professionnel et élégant',
      icon: ['M3 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0', 'M3 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0', 'M20 4 8.1 15.9', 'M14.5 14.5 20 20', 'M8.1 8.1 12 12']
    }
  ];
}
