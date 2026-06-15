import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  readonly navItems = [
    'Dashboard',
    'Job Tracker',
    'Learning',
    'Portfolio',
    'Settings',
  ];
}
