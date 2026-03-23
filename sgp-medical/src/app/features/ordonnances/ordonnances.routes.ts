import { Routes } from '@angular/router';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <div style="max-width: 900px; margin: 0 auto; padding: 24px;">
      <h1>📋 Ordonnances</h1>
      <p style="color: #7f8c8d;">Module des ordonnances — chargé en lazy loading.</p>
      <div style="background: #d5f5e3; padding: 20px; border-radius: 12px; margin: 16px 0;">
        <p>Ce module sera développé dans une prochaine itération.</p>
        <p>Il permettra la gestion des ordonnances, prescriptions et renouvellements.</p>
      </div>
    </div>
  `
})
class OrdonnancesHomeComponent {}

export const ORDONNANCES_ROUTES: Routes = [
  { path: '', component: OrdonnancesHomeComponent }
];
