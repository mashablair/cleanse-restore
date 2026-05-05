import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './auth.css'
})
export class SignupComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  error = signal('');
  loading = signal(false);

  async onSubmit() {
    this.error.set('');

    if (!this.name.trim()) {
      this.error.set('Please enter your name.');
      return;
    }
    if (!this.email.trim()) {
      this.error.set('Please enter your email.');
      return;
    }
    if (this.password.length < 6) {
      this.error.set('Password must be at least 6 characters.');
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error.set('Passwords do not match.');
      return;
    }

    this.loading.set(true);
    try {
      await this.authService.signUp(this.email, this.password, this.name);
      this.router.navigate(['/onboarding']);
    } catch (err: any) {
      this.error.set(err.message || 'Something went wrong. Please try again.');
    } finally {
      this.loading.set(false);
    }
  }
}
