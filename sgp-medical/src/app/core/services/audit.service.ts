import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { AuditAction, AuditLog } from '../../features/patients/models/patient.model';

@Injectable({ providedIn: 'root' })
export class AuditService {
  private logs: AuditLog[] = [];

  constructor(private authService: AuthService) {}

  log(action: AuditAction, patientId?: string, details?: string): void {
    const entree: AuditLog = {
      timestamp: new Date().toISOString(),
      utilisateurId: this.authService.getUtilisateurConnecte()?.id ?? 'inconnu',
      utilisateurRole: this.authService.getRole(),
      action,
      patientId,
      details,
      adresseIP: 'client-side',
    };
    this.logs.push(entree);
    console.log('[AUDIT]', entree);
  }

  getLogs(): AuditLog[] {
    return [...this.logs];
  }
}
