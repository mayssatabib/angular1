import { CanActivateFn, CanDeactivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { AuditService } from '../services/audit.service';
import { PatientFormComponent } from '../../features/patients/components/patient-form/patient-form.component';

// Contrôle d'Accès Basé sur les Rôles (RBAC)
export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const rolesRequis: string[] = route.data?.['rolesRequis'] ?? [];
  const roleUtilisateur = auth.getRole();

  if (rolesRequis.length === 0 || rolesRequis.includes(roleUtilisateur)) {
    return true;
  }

  // Accès refusé - journaliser la tentative
  inject(AuditService).log('ACCES_REFUSE', undefined,
    `Route: ${state.url}, Role: ${roleUtilisateur}, Requis: ${rolesRequis.join(',')}`
  );

  return router.createUrlTree(['/tableau-de-bord']);
};

// Vérification authentification
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.estConnecte()) {
    return true;
  }

  return router.createUrlTree(['/tableau-de-bord']);
};

// CanDeactivate - Protéger les formulaires non sauvegardés
export const formulaireNonSauvegardeGuard: CanDeactivateFn<PatientFormComponent> =
  (component) => {
    if (component.formulaire?.dirty) {
      return confirm(
        'Des modifications non sauvegardées seront perdues. Continuer quand même ?'
      );
    }
    return true;
  };
