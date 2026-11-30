import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

/** Nom du formulaire Netlify, déclaré aussi en version statique dans src/index.html. */
const NETLIFY_FORM_NAME = 'devis';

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
      'form-name': NETLIFY_FORM_NAME,
      'bot-field': this.botField,
      ...this.formData
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      this.submitSuccess = true;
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
