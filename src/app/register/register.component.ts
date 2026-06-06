import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  name = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  isLoading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  showPassword = signal(false);
  showConfirm = signal(false);

  constructor(private authService: AuthService, private router: Router) {}

  get passwordStrength(): number {
    const p = this.password();
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  }

  get strengthLabel(): string {
    const s = this.passwordStrength;
    if (s === 0) return '';
    if (s === 1) return 'Débil';
    if (s === 2) return 'Regular';
    if (s === 3) return 'Buena';
    return 'Fuerte';
  }

  get strengthColor(): string {
    const s = this.passwordStrength;
    if (s === 1) return '#ef4444';
    if (s === 2) return '#f59e0b';
    if (s === 3) return '#6366f1';
    if (s === 4) return '#10b981';
    return 'transparent';
  }

  async onSubmit() {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.name() || !this.email() || !this.password() || !this.confirmPassword()) {
      this.errorMessage.set('Por favor completa todos los campos.');
      return;
    }

    if (this.password() !== this.confirmPassword()) {
      this.errorMessage.set('Las contraseñas no coinciden.');
      return;
    }

    if (this.password().length < 6) {
      this.errorMessage.set('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    this.isLoading.set(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.name(),
          email: this.email(),
          password: this.password()
        })
      });

      const data = await response.json();

      if (data.success) {
        this.successMessage.set('¡Cuenta creada! Redirigiendo al login...');
        setTimeout(() => this.router.navigate(['/login']), 2000);
      } else {
        this.errorMessage.set(data.message || 'Error al crear la cuenta.');
      }
    } catch {
      this.errorMessage.set('Error al conectar con el servidor.');
    } finally {
      this.isLoading.set(false);
    }
  }

  togglePassword() { this.showPassword.update(v => !v); }
  toggleConfirm() { this.showConfirm.update(v => !v); }
}
