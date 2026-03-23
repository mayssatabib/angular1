import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.scss']
})
export class PatientFormComponent implements OnInit {
  patientForm!: FormGroup;
  modeEdition = false;

  // Alias pour le guard
  get formulaire(): FormGroup {
    return this.patientForm;
  }

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const patientExistant = id ? this.patientService.getPatientById(id) : null;
    this.modeEdition = !!patientExistant;

    this.patientForm = this.fb.group({
      // Identité
      nom: ['', [Validators.required, Validators.minLength(2),
                 Validators.pattern(/^[a-zA-ZÀ-ÿ\s\-']+$/)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      dateNaissance: [null, [Validators.required, this.validateurDatePassee]],
      sexe: ['', Validators.required],
      ins: ['', [Validators.required, Validators.pattern(/^[12][0-9]{12}$/)]],

      // Coordonnées
      telephone: ['', [Validators.required,
                       Validators.pattern(/^0[1-9](\s?\d{2}){4}$/)]],
      email: ['', [Validators.email]],

      // Adresse
      adresse: this.fb.group({
        ligne1: ['', Validators.required],
        ligne2: [''],
        codePostal: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
        ville: ['', Validators.required],
        pays: ['France', Validators.required],
      }),

      // Médical
      groupeSanguin: [''],
      medecinTraitantId: ['', Validators.required],
      antecedents: this.fb.array([]),
      allergies: this.fb.array([]),
    });

    if (patientExistant) {
      this.patientForm.patchValue(patientExistant);
      patientExistant.antecedents.forEach(a => this.ajouterAntecedent(a));
      patientExistant.allergies.forEach(a => this.ajouterAllergie(a));
    }
  }

  // FormArrays
  get antecedents(): FormArray { return this.patientForm.get('antecedents') as FormArray; }
  get allergies(): FormArray { return this.patientForm.get('allergies') as FormArray; }

  ajouterAntecedent(valeur = ''): void {
    this.antecedents.push(this.fb.control(valeur, Validators.required));
  }

  supprimerAntecedent(index: number): void {
    this.antecedents.removeAt(index);
  }

  ajouterAllergie(allergie?: any): void {
    this.allergies.push(this.fb.group({
      substance: [allergie?.substance ?? '', Validators.required],
      reaction: [allergie?.reaction ?? '', Validators.required],
      severite: [allergie?.severite ?? 'moderee', Validators.required],
      dateDeclaration: [allergie?.dateDeclaration ?? new Date(), Validators.required],
    }));
  }

  supprimerAllergie(index: number): void {
    this.allergies.removeAt(index);
  }

  // Validateur personnalisé : date dans le passé
  validateurDatePassee(ctrl: AbstractControl) {
    if (!ctrl.value) return null;
    return new Date(ctrl.value) < new Date() ? null : { dateAvenir: true };
  }

  onSoumettre(): void {
    if (this.patientForm.valid) {
      const formValue = this.patientForm.value;
      if (this.modeEdition) {
        const id = this.route.snapshot.paramMap.get('id')!;
        const existing = this.patientService.getPatientById(id);
        if (existing) {
          this.patientService.mettreAJourPatient({ ...existing, ...formValue });
        }
      } else {
        this.patientService.ajouterPatient({
          ...formValue,
          statut: 'actif',
          niveauUrgence: 'vert',
          traitementEnCours: [],
        });
      }
      this.router.navigate(['/patients']);
    } else {
      this.patientForm.markAllAsTouched();
    }
  }
}
