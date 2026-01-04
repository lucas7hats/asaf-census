import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-2xl font-bold mb-4">Ajouter Membre</h2>
    <p class="text-gray-600">[Formulaire à implémenter]</p>
  </div>`
})
export class MemberFormComponent {}
