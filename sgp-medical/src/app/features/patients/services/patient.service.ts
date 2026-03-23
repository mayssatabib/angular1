import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';
import { Patient, NiveauUrgence } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  // État interne (mutable, privé)
  private patientsSubject = new BehaviorSubject<Patient[]>([]);
  private patientCourantSubject = new BehaviorSubject<Patient | null>(null);
  private chargementSubject = new BehaviorSubject<boolean>(false);

  // Observables publics (lecture seule)
  readonly patients$ = this.patientsSubject.asObservable();
  readonly patientCourant$ = this.patientCourantSubject.asObservable();
  readonly enChargement$ = this.chargementSubject.asObservable();

  // Flux dérivés avec opérateurs RxJS
  readonly patientsUrgents$ = this.patients$.pipe(
    map(pts => pts.filter(p => p.niveauUrgence === 'rouge' || p.niveauUrgence === 'orange')),
    distinctUntilChanged()
  );

  readonly statistiques$ = this.patients$.pipe(
    map(pts => ({
      total: pts.length,
      actifs: pts.filter(p => p.statut === 'actif').length,
      urgencesRouge: pts.filter(p => p.niveauUrgence === 'rouge').length,
      allergies: pts.filter(p => p.allergies.length > 0).length,
    }))
  );

  constructor() {
    // Charger des données de démonstration
    this.chargerDonneesDemo();
  }

  getPatients(): Patient[] {
    return [...this.patientsSubject.getValue()];
  }

  getPatientById(id: string): Patient | undefined {
    return this.patientsSubject.getValue().find(p => p.id === id);
  }

  definirPatientCourant(patient: Patient | null): void {
    this.patientCourantSubject.next(patient);
  }

  ajouterPatient(patient: Omit<Patient, 'id' | 'dateCreation' | 'dateDerniereModification'>): void {
    const nouveau: Patient = {
      ...patient,
      id: crypto.randomUUID(),
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    };
    const current = this.patientsSubject.getValue();
    this.patientsSubject.next([...current, nouveau]);
  }

  mettreAJourPatient(updated: Patient): void {
    const patients = this.patientsSubject.getValue().map(
      p => p.id === updated.id ? { ...updated, dateDerniereModification: new Date() } : p
    );
    this.patientsSubject.next(patients);
    if (this.patientCourantSubject.getValue()?.id === updated.id) {
      this.patientCourantSubject.next(updated);
    }
  }

  modifierNiveauUrgence(id: string, niveau: NiveauUrgence): void {
    const patient = this.getPatientById(id);
    if (patient) this.mettreAJourPatient({ ...patient, niveauUrgence: niveau });
  }

  private chargerDonneesDemo(): void {
    const patients: Patient[] = [
      {
        id: 'pat-001',
        ins: '1850612075047',
        nom: 'Dupont',
        prenom: 'Marie',
        dateNaissance: new Date('1985-06-12'),
        sexe: 'F',
        groupeSanguin: 'A+',
        adresse: { ligne1: '12 Rue de la Paix', codePostal: '75002', ville: 'Paris', pays: 'France' },
        telephone: '01 23 45 67 89',
        email: 'marie.dupont@email.fr',
        medecinTraitantId: 'doc-001',
        statut: 'actif',
        niveauUrgence: 'vert',
        allergies: [
          { substance: 'Pénicilline', reaction: 'Urticaire', severite: 'moderee', dateDeclaration: new Date('2020-03-15') }
        ],
        antecedents: ['Hypertension artérielle', 'Appendicectomie 2010'],
        traitementEnCours: ['Amlodipine 5mg', 'Aspirine 100mg'],
        dernieresConstantes: {
          tensionSystolique: 135, tensionDiastolique: 85, frequenceCardiaque: 72,
          temperature: 36.8, saturationO2: 98, poids: 68, taille: 165, dateMesure: new Date()
        },
        dateCreation: new Date('2024-01-15'),
        dateDerniereModification: new Date()
      },
      {
        id: 'pat-002',
        ins: '2920315123456',
        nom: 'Martin',
        prenom: 'Jean',
        dateNaissance: new Date('1992-03-15'),
        sexe: 'M',
        groupeSanguin: 'O-',
        adresse: { ligne1: '45 Avenue des Champs-Élysées', codePostal: '75008', ville: 'Paris', pays: 'France' },
        telephone: '06 12 34 56 78',
        email: 'jean.martin@email.fr',
        medecinTraitantId: 'doc-001',
        statut: 'actif',
        niveauUrgence: 'rouge',
        allergies: [],
        antecedents: ['Diabète type 2'],
        traitementEnCours: ['Metformine 1000mg', 'Insuline Lantus'],
        dernieresConstantes: {
          tensionSystolique: 185, tensionDiastolique: 110, frequenceCardiaque: 95,
          temperature: 38.2, saturationO2: 88, poids: 92, taille: 178, dateMesure: new Date()
        },
        dateCreation: new Date('2024-02-20'),
        dateDerniereModification: new Date()
      },
      {
        id: 'pat-003',
        ins: '1780923098765',
        nom: 'Bernard',
        prenom: 'Sophie',
        dateNaissance: new Date('1978-09-23'),
        sexe: 'F',
        groupeSanguin: 'AB+',
        adresse: { ligne1: '8 Rue du Commerce', codePostal: '69001', ville: 'Lyon', pays: 'France' },
        telephone: '04 56 78 90 12',
        medecinTraitantId: 'doc-002',
        statut: 'actif',
        niveauUrgence: 'orange',
        allergies: [
          { substance: 'Iode', reaction: 'Choc anaphylactique', severite: 'severe', dateDeclaration: new Date('2019-11-01') },
          { substance: 'Arachide', reaction: 'Œdème de Quincke', severite: 'severe', dateDeclaration: new Date('2015-06-12') }
        ],
        antecedents: ['Asthme chronique', 'Fracture du fémur 2015'],
        traitementEnCours: ['Ventoline', 'Symbicort'],
        dateCreation: new Date('2024-03-10'),
        dateDerniereModification: new Date()
      },
      {
        id: 'pat-004',
        ins: '1650101054321',
        nom: 'Leroy',
        prenom: 'Pierre',
        dateNaissance: new Date('1965-01-01'),
        sexe: 'M',
        groupeSanguin: 'B+',
        adresse: { ligne1: '22 Boulevard Haussmann', codePostal: '75009', ville: 'Paris', pays: 'France' },
        telephone: '01 98 76 54 32',
        email: 'pierre.leroy@email.fr',
        medecinTraitantId: 'doc-001',
        statut: 'actif',
        niveauUrgence: 'jaune',
        allergies: [],
        antecedents: ['BPCO', 'Tabagisme actif'],
        traitementEnCours: ['Spiriva', 'Prednisone 5mg'],
        dernieresConstantes: {
          tensionSystolique: 145, tensionDiastolique: 92, frequenceCardiaque: 80,
          temperature: 37.1, saturationO2: 92, poids: 85, taille: 175, dateMesure: new Date()
        },
        dateCreation: new Date('2024-04-05'),
        dateDerniereModification: new Date()
      }
    ];
    this.patientsSubject.next(patients);
  }
}
