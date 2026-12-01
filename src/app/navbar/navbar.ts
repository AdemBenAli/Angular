import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly links: NavLink[] = [
    { label: 'Accueil', path: '/' },
    { label: 'Profil', path: '/profile' },
    { label: 'Conférences', path: '/conferences' },
    { label: 'Amis', path: '/friends' },
    { label: 'Notifications', path: '/notifications' },
    { label: 'Communication', path: '/communication' },
    { label: 'Admin', path: '/admin' },
  ];
}
