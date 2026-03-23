import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PatientService } from '../patients/services/patient.service';

@Component({
  selector: 'app-tableau-bord',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tableau-bord.component.html',
  styleUrls: ['./tableau-bord.component.scss']
})
export class TableauBordComponent implements OnInit {
  statistiques = { total: 0, actifs: 0, urgencesRouge: 0, allergies: 0 };

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.patientService.statistiques$.subscribe(stats => {
      this.statistiques = stats;
    });
  }
}
