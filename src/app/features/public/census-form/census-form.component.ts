import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-census-form',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
      <h1 class="text-3xl font-bold mb-4">Formulaire de Recensement</h1>
      <p class="text-gray-600">[Formulaire public à implémenter]</p>
    </div>
  </div>`
})
export class CensusFormComponent {}
