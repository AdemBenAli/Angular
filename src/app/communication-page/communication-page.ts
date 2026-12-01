import { Component, signal } from '@angular/core';
import { MessageChild } from '../message-child/message-child';

@Component({
  selector: 'app-communication-page',
  imports: [MessageChild],
  template: `
    <section class="card card--blue communication-demo" aria-labelledby="communication-title">
      <div class="card__layout">
        <div class="card__icon" aria-hidden="true">↔</div>
        <div>
          <h2 id="communication-title">Communication parent-enfant</h2>
          <p>Le parent envoie un message au composant enfant, qui peut lui répondre.</p>
          <app-message-child
            [message]="messageForChild"
            (replied)="receiveReply($event)"
          />
          <p class="parent-reply" aria-live="polite">
            Réponse reçue par le parent :
            <strong>{{ replyFromChild() || 'Cliquez sur le bouton de l’enfant.' }}</strong>
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [`.communication-demo h2 { margin-top: 0; } .parent-reply { margin-bottom: 0; }`],
})
export class CommunicationPage {
  readonly messageForChild = 'Bonjour depuis le composant parent !';
  readonly replyFromChild = signal('');

  receiveReply(reply: string): void {
    this.replyFromChild.set(reply);
  }
}
