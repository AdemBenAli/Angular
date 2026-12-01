import { Component, computed, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  readonly conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: "Les nouveautés d'Angular 21 : signals, zoneless, contrôle de flux natif.",
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur signal(), computed() et effect().',
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 40,
      nbParticipants: 34,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama des technologies et tendances du développement web.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 150,
      nbParticipants: 150,
    },
  ];

  readonly searchTerm = signal('');
  readonly selectedConference = signal<Conference | null>(null);
  readonly today = new Date();

  readonly filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    return this.conferences.filter(
      (c) => c.date >= this.today && c.title.toLowerCase().includes(term),
    );
  });

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  register(c: Conference): void {
    if (this.remainingPlaces(c) > 0) {
      c.nbParticipants++;
    }
  }

  selectConference(conference: Conference): void {
    this.selectedConference.set(conference);
  }
}
