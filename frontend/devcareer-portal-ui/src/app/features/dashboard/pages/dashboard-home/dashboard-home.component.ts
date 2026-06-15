import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-dashboard-home',
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css',
})
export class DashboardHomeComponent {
  readonly cards = [
    'Total job applications',
    'Applications by status',
    'Upcoming interviews',
    'Questions to review today',
  ];
}
