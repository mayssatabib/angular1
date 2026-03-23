import { Routes } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <div style="max-width: 900px; margin: 0 auto; padding: 24px;">
      <h1>💊 Consultations</h1>
      <p style="color: #7f8c8d;">Module des consultations médicales — chargé en lazy loading.</p>
      <div style="background: #eaf2f8; padding: 20px; border-radius: 12px; margin: 16px 0;">
        <p>Ce module sera développé dans une prochaine itération.</p>
        <p>Il permettra de gérer les consultations médicales, les rendez-vous et les comptes rendus.</p>
      </div>
    </div>
  `
})
class ConsultationsHomeComponent {}

export const CONSULTATIONS_ROUTES: Routes = [
  { path: '', component: ConsultationsHomeComponent }
];
