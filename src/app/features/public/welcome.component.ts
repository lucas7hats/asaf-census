import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  template: `<div
    class="min-h-screen bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center"
  >
    <div class="text-center text-white">
      <h1 class="text-5xl font-bold mb-4">ASAF Census</h1>
      <p class="text-xl mb-8">Système de Recensement des Membres ASAF</p>

      <div class="space-y-4">
        <button
          (click)="goToAdmin()"
          class="block px-8 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Accédez à l'Admin
        </button>

        <button
          (click)="goToForm()"
          class="block px-8 py-3 bg-orange-700 text-white rounded-lg font-semibold hover:bg-orange-800 transition"
        >
          Formulaire de Recensement
        </button>

        <div *ngIf="(currentUser$ | async) as user" class="mt-6 pt-6 border-t border-white">
          <p>Connecté : {{ user.email }}</p>
          <button
            (click)="logout()"
            class="mt-2 px-4 py-2 bg-red-500 rounded hover:bg-red-600"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </div>
  </div>`
})
export class WelcomeComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  currentUser$ = this.authService.currentUser$;

  goToAdmin(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  goToForm(): void {
    this.router.navigate(['/form']);
  }

  async logout(): Promise<void> {
    await this.authService.logout();
  }
}
