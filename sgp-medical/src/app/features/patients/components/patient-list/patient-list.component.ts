import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { AuditService } from '../../../../core/services/audit.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Patient } from '../../models/patient.model';
import { PatientCardComponent } from '../patient-card/patient-card.component';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, FormsModule, PatientCardComponent],
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss']
})
export class PatientListComponent implements OnInit {
  patients: Patient[] = [];
  patientsFiltres: Patient[] = [];
  filtreRecherche = '';
  filtreUrgence = '';

  constructor(
    private patientService: PatientService,
    private auditService: AuditService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.patientService.patients$.subscribe(patients => {
      this.patients = patients;
      this.appliquerFiltres();
    });
  }

  appliquerFiltres(): void {
    let result = [...this.patients];

    if (this.filtreRecherche) {
      const search = this.filtreRecherche.toLowerCase();
      result = result.filter(p =>
        p.nom.toLowerCase().includes(search) ||
        p.prenom.toLowerCase().includes(search) ||
        p.ins.includes(search)
      );
    }

    if (this.filtreUrgence) {
      result = result.filter(p => p.niveauUrgence === this.filtreUrgence);
    }

    this.patientsFiltres = result;
  }

  trackByPatientId(index: number, patient: Patient): string {
    return patient.id;
  }

  ouvrirDossier(patient: Patient): void {
    this.auditService.log('CONSULTATION_DOSSIER', patient.id);
    this.router.navigate(['/patients', patient.id]);
  }

  onUrgence(data: { patient: Patient; motif: string }): void {
    this.patientService.modifierNiveauUrgence(data.patient.id, 'rouge');
    this.auditService.log('MODIFICATION_PATIENT', data.patient.id, `Urgence: ${data.motif}`);
    alert(`Urgence signalée pour ${data.patient.prenom} ${data.patient.nom} : ${data.motif}`);
  }

  creerNouveauPatient(): void {
    this.router.navigate(['/patients/nouveau']);
  }
}
