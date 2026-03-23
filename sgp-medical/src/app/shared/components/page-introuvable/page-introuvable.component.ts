import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-page-introuvable',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="not-found">
      <h1>404</h1>
      <p>Page introuvable</p>
      <a routerLink="/tableau-de-bord" class="btn">Retour au tableau de bord</a>
    </div>
  `,
  styles: [`
    .not-found {
      text-align: center;
      padding: 80px 24px;
      h1 { font-size: 96px; color: #bdc3c7; margin: 0; }
      p { font-size: 20px; color: #7f8c8d; margin: 8px 0 32px; }
      .btn {
        display: inline-block;
        padding: 12px 24px;
        background: #3498db;
        color: #fff;
        text-decoration: none;
        border-radius: 8px;
        font-weight: 600;
        &:hover { background: #2980b9; }
      }
    }
  `]
})
export class PageIntrouvableComponent {}
