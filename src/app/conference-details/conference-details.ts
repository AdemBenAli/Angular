import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  readonly conference = input.required<Conference>();
  readonly remainingPlaces = input.required<number>();
  readonly registrationRequested = output<Conference>();

  register(): void {
    this.registrationRequested.emit(this.conference());
  }
}
