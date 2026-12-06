import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

/** Script PHP (public/devis.php) qui envoie la demande par email depuis l'hébergement Hostinger. */
const QUOTE_ENDPOINT = '/devis.php';

@Component({
  selector: 'app-quote',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quote.component.html',
  styleUrls: ['./quote.component.scss']
})
export class QuoteComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  };

  /** Champ piège anti-spam (honeypot), doit rester vide. */
  botField = '';

  /** Moment d'affichage du formulaire : un envoi trop rapide est écarté comme robot côté serveur. */
  private startedAt = Date.now();

  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  async onSubmit(form?: NgForm) {
    if (this.isSubmitting) {
      return;
    }
    this.isSubmitting = true;
    this.submitError = false;

    const body = new URLSearchParams({
      'bot-field': this.botField,
      'started-at': String(this.startedAt),
      ...this.formData
    });

    try {
      const response = await fetch(QUOTE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const result = await response.json().catch(() => null);
      if (!result?.ok) {
        throw new Error('Réponse inattendue du serveur');
      }

      this.submitSuccess = true;
      this.startedAt = Date.now();
      form?.resetForm();
      this.formData = { name: '', email: '', phone: '', company: '', service: '', message: '' };
      setTimeout(() => (this.submitSuccess = false), 5000);
    } catch (error) {
      console.error('Envoi du formulaire de devis impossible', error);
      this.submitError = true;
    } finally {
      this.isSubmitting = false;
    }
  }
}
