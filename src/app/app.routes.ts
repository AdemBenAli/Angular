import { Routes } from '@angular/router';
import { UserProfile } from './user-profile/user-profile';
import { ConferenceList } from './conference-list/conference-list';
import { FriendsList } from './friends-list/friends-list';
import { Notifications } from './notifications/notifications';
import { AdminPage } from './admin-page/admin-page';
import { CommunicationPage } from './communication-page/communication-page';
import { NotFoundPage } from './not-found-page/not-found-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'conferences' },
  { path: 'conferences', component: ConferenceList },
  { path: 'profile', component: UserProfile },
  { path: 'friends', component: FriendsList },
  { path: 'notifications', component: Notifications },
  { path: 'communication', component: CommunicationPage },
  { path: 'admin', component: AdminPage },
  { path: '**', component: NotFoundPage },
];
