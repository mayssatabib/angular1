// src/app/features/patients/models/patient.model.ts

export type Sexe = 'M' | 'F' | 'I' | 'U';  // Male, Female, Indéterminé, Unknown
export type GroupeSanguin = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type StatutPatient = 'actif' | 'inactif' | 'decede' | 'transfere';
export type NiveauUrgence = 'vert' | 'jaune' | 'orange' | 'rouge';

export interface Adresse {
  ligne1: string;
  ligne2?: string;
  codePostal: string;
  ville: string;
  pays: string;
}

export interface Allergie {
  substance: string;
  reaction: string;
  severite: 'legere' | 'moderee' | 'severe';
  dateDeclaration: Date;
}

export interface ConstantesVitales {
  tensionSystolique?: number;   // mmHg
  tensionDiastolique?: number;  // mmHg
  frequenceCardiaque?: number;  // bpm
  temperature?: number;         // Celsius
  saturationO2?: number;        // %
  poids?: number;               // kg
  taille?: number;              // cm
  dateMesure: Date;
}

export interface Patient {
  id: string;                   // UUID interne
  ins: string;                  // Identité Nationale de Santé (NIR)
  nom: string;
  prenom: string;
  dateNaissance: Date;
  sexe: Sexe;
  groupeSanguin?: GroupeSanguin;
  adresse: Adresse;
  telephone: string;
  email?: string;
  medecinTraitantId: string;
  statut: StatutPatient;
  niveauUrgence?: NiveauUrgence;
  allergies: Allergie[];
  antecedents: string[];
  traitementEnCours: string[];
  dernieresConstantes?: ConstantesVitales;
  dateCreation: Date;
  dateDerniereModification: Date;
}

// Interfaces FHIR pour le mapping API
export interface FhirPatient {
  id: string;
  resourceType: string;
  identifier?: { system: string; value: string }[];
  name?: { family: string; given?: string[] }[];
  birthDate: string;
  gender: string;
  telecom?: { system: string; value: string }[];
  address?: { line?: string[]; city?: string; postalCode?: string; country?: string }[];
}

export interface FhirBundle<T> {
  resourceType: string;
  total?: number;
  entry?: { resource: T }[];
}

export interface FhirObservation {
  id: string;
  resourceType: string;
  code: { coding: { code: string; display: string }[] };
  valueQuantity?: { value: number; unit: string };
  effectiveDateTime: string;
}

export interface AuditLog {
  timestamp: string;
  utilisateurId: string;
  utilisateurRole: string;
  action: AuditAction;
  patientId?: string;
  details?: string;
  adresseIP: string;
}

export type AuditAction =
  | 'CONSULTATION_DOSSIER'
  | 'MODIFICATION_PATIENT'
  | 'CREATION_ORDONNANCE'
  | 'VIEW_SENSITIVE'
  | 'EXPORT_DONNEES'
  | 'SUPPRESSION_DONNEES'
  | 'ACCES_REFUSE';
