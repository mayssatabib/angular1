import { Routes } from '@angular/router';
import { TableauBordComponent } from './features/tableau-bord/tableau-bord.component';
import { PatientListComponent } from './features/patients/components/patient-list/patient-list.component';
import { PatientFormComponent } from './features/patients/components/patient-form/patient-form.component';
import { PatientDetailComponent } from './features/patients/components/patient-detail/patient-detail.component';
import { PageIntrouvableComponent } from './shared/components/page-introuvable/page-introuvable.component';
import { authGuard, roleGuard, formulaireNonSauvegardeGuard } from './core/guards/guards';

export const routes: Routes = [
  // Redirection racine
  { path: '', redirectTo: '/tableau-de-bord', pathMatch: 'full' },

  // Routes principales
  { path: 'tableau-de-bord', component: TableauBordComponent },

  // Module Patients (chargé en mode eager pour accès rapide)
  { path: 'patients', component: PatientListComponent },
  {
    path: 'patients/nouveau',
    component: PatientFormComponent,
    canDeactivate: [formulaireNonSauvegardeGuard]
  },
  { path: 'patients/:id', component: PatientDetailComponent },
  {
    path: 'patients/:id/modifier',
    component: PatientFormComponent,
    canDeactivate: [formulaireNonSauvegardeGuard]
  },

  // Modules chargés de manière paresseuse (lazy loading)
  {
    path: 'consultations',
    loadChildren: () => import('./features/consultations/consultations.routes')
      .then(m => m.CONSULTATIONS_ROUTES)
  },
  {
    path: 'ordonnances',
    loadChildren: () => import('./features/ordonnances/ordonnances.routes')
      .then(m => m.ORDONNANCES_ROUTES)
  },

  // Wildcard - doit être la dernière route
  { path: '**', component: PageIntrouvableComponent }
];
