import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { AuditService } from '../../../../core/services/audit.service';
import { Patient } from '../../models/patient.model';
import { AgePipe } from '../../../../shared/pipes/age.pipe';
import { InsFormatPipe } from '../../../../shared/pipes/ins-format.pipe';
import { SensitiveDataDirective } from '../../../../shared/directives/sensitive-data.directive';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, AgePipe, InsFormatPipe, SensitiveDataDirective],
  templateUrl: './patient-detail.component.html',
  styleUrls: ['./patient-detail.component.scss']
})
export class PatientDetailComponent implements OnInit {
  patient?: Patient;
  ongletActif = 'dossier';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private patientService: PatientService,
    private auditService: AuditService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id') ?? '';
      this.patient = this.patientService.getPatientById(id);

      if (!this.patient) {
        this.router.navigate(['/patients']);
        return;
      }

      this.auditService.log('CONSULTATION_DOSSIER', id);
      this.patientService.definirPatientCourant(this.patient);
    });

    this.route.queryParamMap.subscribe(q => {
      this.ongletActif = q.get('onglet') ?? 'dossier';
    });
  }

  changerOnglet(onglet: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { onglet },
      queryParamsHandling: 'merge'
    });
  }

  get couleurUrgence(): string {
    switch (this.patient?.niveauUrgence) {
      case 'rouge': return '#e74c3c';
      case 'orange': return '#e67e22';
      case 'jaune': return '#f1c40f';
      case 'vert': return '#27ae60';
      default: return '#95a5a6';
    }
  }
}
