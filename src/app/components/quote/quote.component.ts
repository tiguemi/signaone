import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

/**
 * Envoi des demandes de devis par Web3Forms (https://web3forms.com), qui les transmet par email
 * à contact@signaone.fr. La clé d'accès n'est pas secrète : elle indique seulement la boîte de réception.
 */
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'ace84298-a0b5-4ead-8a46-fa021cbac75b';

const SERVICE_LABELS: Record<string, string> = {
  'enseigne-lumineuse': 'Enseigne lumineuse',
  'signaletique-interieure': 'Signalétique intérieure',
  'habillage-facade': 'Habillage de façade',
  'marquage-vehicule': 'Marquage véhicule',
  'panneau-publicitaire': 'Panneau publicitaire',
  'lettrage-decoupe': 'Lettrage découpé',
  'autre': 'Autre'
};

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

    // Piège anti-spam rempli : robot. On simule un succès sans rien envoyer.
    if (this.botField) {
      this.isSubmitting = false;
      this.submitSuccess = true;
      return;
    }

    const { name, company, email, phone, service, message } = this.formData;
    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Demande de devis : ${name}${company ? ` (${company})` : ''}`,
      from_name: 'Site Signa One',
      replyto: email,
      botcheck: '',
      'Nom': name,
      'Entreprise': company || 'Non précisée',
      'Email': email,
      'Téléphone': phone,
      'Service': SERVICE_LABELS[service] ?? 'Non précisé',
      'Projet': message
    };

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error('Réponse inattendue du serveur');
      }

      this.submitSuccess = true;
      form?.resetForm();
      this.formData = { name: '', email: '', phone: '', company: '', service: '', message: '' };
      setTimeout(() => (this.submitSuccess = false), 8000);
    } catch (error) {
      console.error('Envoi du formulaire de devis impossible', error);
      this.submitError = true;
    } finally {
      this.isSubmitting = false;
    }
  }
}
