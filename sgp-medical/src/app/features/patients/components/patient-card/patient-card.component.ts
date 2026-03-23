import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { Patient } from '../../models/patient.model';
import { AgePipe } from '../../../../shared/pipes/age.pipe';
import { InsFormatPipe } from '../../../../shared/pipes/ins-format.pipe';
import { SensitiveDataDirective } from '../../../../shared/directives/sensitive-data.directive';

@Component({
  selector: 'app-patient-card',
  standalone: true,
  imports: [CommonModule, FormsModule, AgePipe, InsFormatPipe, SensitiveDataDirective],
  templateUrl: './patient-card.component.html',
  styleUrls: ['./patient-card.component.scss']
})
export class PatientCardComponent implements OnInit, OnDestroy {
  @Input({ required: true }) patient!: Patient;
  @Input() showSensitiveData = false;
  @Output() patientSelected = new EventEmitter<Patient>();
  @Output() urgenceSignalee = new EventEmitter<{ patient: Patient; motif: string }>();

  private destroy$ = new Subject<void>();
  showUrgenceModal = false;
  motifUrgence = '';

  get age(): number {
    const now = new Date();
    const birth = new Date(this.patient.dateNaissance);
    let a = now.getFullYear() - birth.getFullYear();
    const m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) a--;
    return a;
  }

  get initialles(): string {
    return `${this.patient.prenom[0]}${this.patient.nom[0]}`.toUpperCase();
  }

  get couleurUrgence(): string {
    switch (this.patient.niveauUrgence) {
      case 'rouge': return '#e74c3c';
      case 'orange': return '#e67e22';
      case 'jaune': return '#f1c40f';
      case 'vert': return '#27ae60';
      default: return '#95a5a6';
    }
  }

  get labelUrgence(): string {
    switch (this.patient.niveauUrgence) {
      case 'rouge': return 'CCMU 4/5 - URGENT';
      case 'orange': return 'CCMU 3 - Grave';
      case 'jaune': return 'CCMU 2 - Peu grave';
      case 'vert': return 'CCMU 1 - Stable';
      default: return 'Non évalué';
    }
  }

  ngOnInit(): void {
    console.log('Fiche patient initialisée :', this.patient.ins);
  }

  selectionnerPatient(): void {
    this.patientSelected.emit(this.patient);
  }

  ouvrirModalUrgence(): void {
    this.showUrgenceModal = true;
  }

  fermerModalUrgence(): void {
    this.showUrgenceModal = false;
    this.motifUrgence = '';
  }

  signalerUrgence(): void {
    if (this.motifUrgence.trim()) {
      this.urgenceSignalee.emit({ patient: this.patient, motif: this.motifUrgence });
      this.fermerModalUrgence();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
