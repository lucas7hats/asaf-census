import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `<div
    class="min-h-screen flex items-center justify-center bg-gradient-to-r from-orange-500 to-red-600"
  >
    <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
      <h1 class="text-3xl font-bold mb-6 text-center text-gray-900">
        ASAF Census
      </h1>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            formControlName="email"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="admin@asaf.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Mot de passe
          </label>
          <input
            type="password"
            formControlName="password"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="••••••••"
          />
        </div>

        <div *ngIf="error" class="bg-red-50 border border-red-200 rounded p-3">
          <p class="text-red-600 text-sm">{{ error }}</p>
        </div>

        <button
          type="submit"
          [disabled]="(loading$ | async) || !form.valid"
          class="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
        >
          {{ (loading$ | async) ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>

      <p class="text-center text-sm text-gray-600 mt-4">
        Compte par défaut: lucas7hats@gmail.com / Admin@1122
      </p>
    </div>
  </div>`
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  form = this.fb.group({
    email: ['lucas7hats@gmail.com', [Validators.required, Validators.email]],
    password: ['Admin@1122', [Validators.required, Validators.minLength(6)]]
  });

  loading$ = this.authService.loading$;
  error: string | null = null;

  async onSubmit(): Promise<void> {
    console.log('Form valid?', this.form.valid);
    console.log('Form value:', this.form.value);
    
    if (!this.form.valid) {
      console.warn('Form is invalid');
      this.error = 'Veuillez remplir tous les champs correctement';
      return;
    }

    this.error = null;
    try {
      console.log('Attempting login with:', this.form.value.email);
      await this.authService.login(this.form.value as any);
      console.log('Login successful, navigating to admin');
      this.router.navigate(['/admin/dashboard']);
    } catch (err: any) {
      const errorMsg = err?.message || 'Erreur de connexion';
      console.error('Login error:', errorMsg);
      // Make error messages clearer
      if (errorMsg.includes('Email et mot de passe')) {
        this.error = 'Veuillez remplir l\'email et le mot de passe';
      } else if (errorMsg.includes('n\'existe pas')) {
        this.error = errorMsg;
      } else if (errorMsg.includes('Mot de passe')) {
        this.error = errorMsg;
      } else {
        this.error = 'Erreur de connexion. Essayez: lucas7hats@gmail.com / admin';
      }
    }
  }
}
