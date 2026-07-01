import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  route: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  sidebarOpen = signal(true);

  toggleSidebar() {
    this.sidebarOpen.update((v) => !v);
  }

  menuItems = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: 'assets/img/svg/home.svg',
    },
    { label: 'Usuarios', route: '/usuarios', icon: 'assets/img/svg/users.svg' },
    { label: 'Reportes', route: '/reportes', icon: 'assets/img/svg/chart.svg' },
  ];
}
