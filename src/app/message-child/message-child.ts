import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-message-child',
  templateUrl: './message-child.html',
  styleUrl: './message-child.css',
})
export class MessageChild {
  readonly message = input('');
  readonly replied = output<string>();

  sendReply(): void {
    this.replied.emit('Bonjour depuis le composant enfant !');
  }
}
