import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-member-detail',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="bg-white rounded-lg shadow p-6">
    <h2 class="text-2xl font-bold mb-4">Détail Membre</h2>
    <p class="text-gray-600">[Composant à implémenter]</p>
  </div>`
})
export class MemberDetailComponent {}
