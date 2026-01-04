import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `<div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">Accès Refusé</h1>
      <p class="text-gray-600 mb-6">
        Vous n'avez pas la permission d'accéder à cette page.
      </p>
      <a
        routerLink="/admin/dashboard"
        class="bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700"
      >
        Retour au tableau de bord
      </a>
    </div>
  </div>`
})
export class UnauthorizedComponent {}
