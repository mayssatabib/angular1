import { Injectable } from '@angular/core';

export interface Utilisateur {
  id: string;
  nom: string;
  prenom: string;
  role: 'medecin' | 'infirmier' | 'admin' | 'secretaire';
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Utilisateur simulé pour le développement
  private utilisateurConnecte: Utilisateur | null = {
    id: 'doc-001',
    nom: 'Barbaria',
    prenom: 'Sabri',
    role: 'medecin',
    email: 'sabri.barbaria@hopital.fr'
  };

  private token: string | null = 'jwt-token-dev-simule';

  getUtilisateurConnecte(): Utilisateur | null {
    return this.utilisateurConnecte;
  }

  getRole(): string {
    return this.utilisateurConnecte?.role ?? '';
  }

  getToken(): string | null {
    return this.token;
  }

  estConnecte(): boolean {
    return !!this.utilisateurConnecte;
  }

  peutVoirDonneesSensibles(): boolean {
    const role = this.getRole();
    return role === 'medecin' || role === 'admin';
  }

  deconnecter(): void {
    this.utilisateurConnecte = null;
    this.token = null;
  }

  connecter(utilisateur: Utilisateur, token: string): void {
    this.utilisateurConnecte = utilisateur;
    this.token = token;
  }
}
