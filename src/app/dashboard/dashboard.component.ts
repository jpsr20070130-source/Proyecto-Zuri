import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  user = signal<any>(null);

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    const u = this.authService.getCurrentUser();
    if (!u) {
      this.router.navigate(['/login']);
      return;
    }
    this.user.set(u);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
