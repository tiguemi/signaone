import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isMenuOpen = false;
  activeSection = 'accueil';
  isHome = true;
  isAutorisation = false;

  private sections = ['accueil', 'enseigne', 'autorisation', 'signaletique', 'realisations', 'devis', 'contact'];

  constructor(private router: Router) {}

  ngOnInit() {
    this.isHome = this.router.url === '/';
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.isHome = e.urlAfterRedirects === '/' || e.urlAfterRedirects.startsWith('/#');
      this.isAutorisation = e.urlAfterRedirects.startsWith('/autorisation-enseigne');
      this.closeMenu();
    });
    this.updateActiveSection();
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  navigateTo(section: string) {
    this.activeSection = section;
    this.closeMenu();
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  navigateToSection(section: string) {
    this.closeMenu();
    if (this.isHome) {
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => {
          const el = document.getElementById(section);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 300);
      });
    }
  }

  /** Sur l'accueil : défile jusqu'à la section ; ailleurs : ouvre la page dédiée. */
  goToAutorisation() {
    if (this.isHome) {
      this.navigateToSection('autorisation');
    } else {
      this.closeMenu();
      this.router.navigate(['/autorisation-enseigne']);
    }
  }

  goHome() {
    this.router.navigate(['/']);
    this.closeMenu();
  }

  @HostListener('window:scroll')
  onScroll() {
    if (this.isHome) {
      this.updateActiveSection();
    }
  }

  private updateActiveSection() {
    const scrollY = window.scrollY + 120;
    for (let i = this.sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(this.sections[i]);
      if (el && el.offsetTop <= scrollY) {
        this.activeSection = this.sections[i];
        return;
      }
    }
    this.activeSection = 'accueil';
  }
}
