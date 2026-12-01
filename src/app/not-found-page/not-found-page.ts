import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="card card--blue" aria-labelledby="not-found-title">
      <h2 id="not-found-title">Page introuvable</h2>
      <p>L'adresse demandée ne correspond à aucune page.</p>
      <a routerLink="/conferences">Retour aux conférences</a>
    </section>
  `,
})
export class NotFoundPage {}
