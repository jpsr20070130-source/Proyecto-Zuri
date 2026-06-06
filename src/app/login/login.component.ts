import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = signal('');
  password = signal('');
  gridDots = Array(36).fill(0);
  isLoading = signal(false);
  errorMessage = signal('');
  showPassword = signal(false);

  constructor(private authService: AuthService, private router: Router) {}

  async onSubmit() {
    if (!this.email() || !this.password()) {
      this.errorMessage.set('Por favor completa todos los campos.');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const result = await this.authService.login(this.email(), this.password());
      if (result.success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage.set(result.message || 'Credenciales incorrectas.');
      }
    } catch (err) {
      this.errorMessage.set('Error al conectar con el servidor.');
    } finally {
      this.isLoading.set(false);
    }
  }

  togglePassword() {
    this.showPassword.update(v => !v);
  }
}
