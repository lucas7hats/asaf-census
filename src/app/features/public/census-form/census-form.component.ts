import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MemberService } from '../../../core/services/member.service';
import { Member } from '../../../core/models/member.model';

@Component({
  selector: 'app-census-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `<div class="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-12 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">📋 Formulaire de Recensement ASAF</h1>
        <p class="text-lg text-gray-600">Veuillez remplir tous les champs correctement</p>
      </div>

      <!-- Form -->
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white rounded-lg shadow-lg p-8">
        <!-- Status Message -->
        <div *ngIf="successMessage" class="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p class="text-green-700 font-semibold">✅ {{ successMessage }}</p>
        </div>

        <div *ngIf="errorMessage" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p class="text-red-700 font-semibold">❌ {{ errorMessage }}</p>
        </div>

        <!-- Section 1: Identité -->
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-500">
            1️⃣ Identité
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Sexe -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Sexe *</label>
              <select
                formControlName="sexe"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">-- Sélectionner --</option>
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
              </select>
              <p *ngIf="form.get('sexe')?.invalid && form.get('sexe')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- Nom -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Nom *</label>
              <input
                type="text"
                formControlName="nom"
                placeholder="Ex: Dupont"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('nom')?.invalid && form.get('nom')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- Prénoms -->
            <div class="md:col-span-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Prénoms *</label>
              <input
                type="text"
                formControlName="prenoms"
                placeholder="Ex: Jean Marie"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('prenoms')?.invalid && form.get('prenoms')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- Date de naissance -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Jour de naissance *</label>
              <input
                type="number"
                formControlName="dateNaissanceDay"
                placeholder="01-31"
                min="1"
                max="31"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('dateNaissanceDay')?.invalid && form.get('dateNaissanceDay')?.touched" class="text-red-500 text-sm mt-1">
                Jour invalide
              </p>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Mois de naissance *</label>
              <select
                formControlName="dateNaissanceMonth"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">-- Sélectionner --</option>
                <option value="1">Janvier</option>
                <option value="2">Février</option>
                <option value="3">Mars</option>
                <option value="4">Avril</option>
                <option value="5">Mai</option>
                <option value="6">Juin</option>
                <option value="7">Juillet</option>
                <option value="8">Août</option>
                <option value="9">Septembre</option>
                <option value="10">Octobre</option>
                <option value="11">Novembre</option>
                <option value="12">Décembre</option>
              </select>
              <p *ngIf="form.get('dateNaissanceMonth')?.invalid && form.get('dateNaissanceMonth')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>
          </div>
        </div>

        <!-- Section 2: Localisation -->
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-500">
            2️⃣ Localisation
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Nationalité -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Nationalité *</label>
              <input
                type="text"
                formControlName="nationalite"
                placeholder="Ex: Français"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('nationalite')?.invalid && form.get('nationalite')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- Pays de résidence -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Pays de résidence *</label>
              <input
                type="text"
                formControlName="paysResidence"
                placeholder="Ex: France"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('paysResidence')?.invalid && form.get('paysResidence')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- Ville de résidence -->
            <div class="md:col-span-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Ville de résidence *</label>
              <input
                type="text"
                formControlName="villeResidence"
                placeholder="Ex: Paris"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('villeResidence')?.invalid && form.get('villeResidence')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>
          </div>
        </div>

        <!-- Section 3: Contact -->
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-500">
            3️⃣ Contact
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Téléphone -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Téléphone *</label>
              <input
                type="tel"
                formControlName="telephone"
                placeholder="+33 6 12 34 56 78"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('telephone')?.invalid && form.get('telephone')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- WhatsApp -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">WhatsApp (optionnel)</label>
              <input
                type="tel"
                formControlName="whatsapp"
                placeholder="+33 6 12 34 56 78"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <!-- Email -->
            <div class="md:col-span-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
              <input
                type="email"
                formControlName="email"
                placeholder="exemple@email.com"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('email')?.invalid && form.get('email')?.touched" class="text-red-500 text-sm mt-1">
                Veuillez entrer un email valide
              </p>
            </div>
          </div>
        </div>

        <!-- Section 4: Familial -->
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-500">
            4️⃣ Situation Familiale
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Situation matrimoniale -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Situation matrimoniale *</label>
              <select
                formControlName="situationMatrimoniale"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">-- Sélectionner --</option>
                <option value="Célibataire">Célibataire</option>
                <option value="Marié(e)">Marié(e)</option>
                <option value="Divorcé(e)">Divorcé(e)</option>
                <option value="Veuf(ve)">Veuf(ve)</option>
              </select>
              <p *ngIf="form.get('situationMatrimoniale')?.invalid && form.get('situationMatrimoniale')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- Nombre d'enfants -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre d'enfants *</label>
              <input
                type="number"
                formControlName="nombreEnfants"
                min="0"
                placeholder="0"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('nombreEnfants')?.invalid && form.get('nombreEnfants')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>
          </div>
        </div>

        <!-- Section 5: Spirituel -->
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-500">
            5️⃣ Information Spirituelle
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Communauté religieuse -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Communauté religieuse *</label>
              <input
                type="text"
                formControlName="communauteReligieuse"
                placeholder="Ex: Catholique"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('communauteReligieuse')?.invalid && form.get('communauteReligieuse')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>

            <!-- Poste à l'église -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Poste à l'église (optionnel)</label>
              <input
                type="text"
                formControlName="posteEglise"
                placeholder="Ex: Diacre"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <!-- Poste ASAF -->
            <div class="md:col-span-2">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Poste à l'ASAF *</label>
              <input
                type="text"
                formControlName="posteAsaf"
                placeholder="Ex: Secrétaire"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <p *ngIf="form.get('posteAsaf')?.invalid && form.get('posteAsaf')?.touched" class="text-red-500 text-sm mt-1">
                Ce champ est requis
              </p>
            </div>
          </div>
        </div>

        <!-- Section 6: Engagement -->
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-orange-500">
            6️⃣ Engagement
          </h2>

          <div class="space-y-4">
            <!-- Prestation de service -->
            <div class="flex items-center">
              <input
                type="checkbox"
                formControlName="prestationService"
                id="prestationService"
                class="w-5 h-5 text-orange-600 rounded focus:ring-2 focus:ring-orange-500"
              />
              <label for="prestationService" class="ml-3 text-sm font-semibold text-gray-700">
                Je suis disponible pour une prestation de service
              </label>
            </div>

            <!-- Type de prestation -->
            <div *ngIf="form.get('prestationService')?.value" class="pl-8">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Type de prestation</label>
              <input
                type="text"
                formControlName="typePrestation"
                placeholder="Ex: Infirmier"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <!-- Mot à dire -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Mot à dire (optionnel)</label>
              <textarea
                formControlName="motADire"
                placeholder="Partagez un message..."
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              ></textarea>
            </div>

            <!-- Sujet de prière -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Sujet de prière (optionnel)</label>
              <textarea
                formControlName="sujetPriere"
                placeholder="Partagez un sujet de prière..."
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              ></textarea>
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="flex gap-4 pt-6 border-t border-gray-200">
          <button
            type="submit"
            [disabled]="!form.valid || loading"
            class="flex-1 bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-700 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
          >
            {{ loading ? '⏳ Envoi en cours...' : '✅ Soumettre le formulaire' }}
          </button>
          <button
            type="reset"
            class="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-200"
          >
            🔄 Réinitialiser
          </button>
        </div>
      </form>

      <!-- Footer -->
      <div class="mt-8 text-center text-gray-600 text-sm">
        <p>Les champs marqués avec * sont obligatoires</p>
        <p class="mt-2">
          <a href="/" class="text-orange-600 hover:text-orange-700 font-semibold">← Retour à l'accueil</a>
        </p>
      </div>
    </div>
  </div>`
})
export class CensusFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private memberService = inject(MemberService);
  private router = inject(Router);

  form = this.fb.group({
    sexe: ['', Validators.required],
    nom: ['', Validators.required],
    prenoms: ['', Validators.required],
    dateNaissanceDay: ['', [Validators.required, Validators.min(1), Validators.max(31)]],
    dateNaissanceMonth: ['', Validators.required],
    nationalite: ['', Validators.required],
    paysResidence: ['', Validators.required],
    villeResidence: ['', Validators.required],
    telephone: ['', Validators.required],
    whatsapp: [''],
    email: ['', [Validators.required, Validators.email]],
    situationMatrimoniale: ['', Validators.required],
    nombreEnfants: ['0', Validators.required],
    communauteReligieuse: ['', Validators.required],
    posteEglise: [''],
    posteAsaf: ['', Validators.required],
    prestationService: [false],
    typePrestation: [''],
    motADire: [''],
    sujetPriere: ['']
  });

  loading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  ngOnInit(): void {
    console.log('CensusFormComponent initialized');
  }

  async onSubmit(): Promise<void> {
    if (!this.form.valid) {
      this.errorMessage = 'Veuillez remplir tous les champs requis correctement';
      return;
    }

    this.loading = true;
    this.successMessage = null;
    this.errorMessage = null;

    try {
      const formValue = this.form.value;

      const member: Partial<Member> = {
        sexe: formValue.sexe as 'M' | 'F',
        nom: formValue.nom || '',
        prenoms: formValue.prenoms || '',
        nomComplet: `${formValue.prenoms} ${formValue.nom}`.trim(),
        dateNaissance: {
          day: parseInt(formValue.dateNaissanceDay || '1'),
          month: parseInt(formValue.dateNaissanceMonth || '1')
        },
        nationalite: formValue.nationalite || '',
        paysResidence: formValue.paysResidence || '',
        villeResidence: formValue.villeResidence || '',
        telephone: formValue.telephone || '',
        whatsapp: formValue.whatsapp || '',
        email: formValue.email || '',
        situationMatrimoniale: formValue.situationMatrimoniale as any,
        nombreEnfants: parseInt(formValue.nombreEnfants || '0'),
        communauteReligieuse: formValue.communauteReligieuse || '',
        posteEglise: formValue.posteEglise || '',
        posteAsaf: formValue.posteAsaf || '',
        prestationService: formValue.prestationService || false,
        typePrestation: formValue.typePrestation || '',
        motADire: formValue.motADire || '',
        sujetPriere: formValue.sujetPriere || '',
        statut: 'en_attente',
        createdAt: new Date(),
        updatedAt: new Date(),
        source: 'formulaire',
        searchKeywords: [
          formValue.nom,
          formValue.prenoms,
          formValue.paysResidence,
          formValue.villeResidence
        ].map(k => k?.toLowerCase()).filter((k): k is string => !!k)
      };

      console.log('Submitting member:', member);
      const newMemberId = await this.memberService.createMember(member as any);

      this.successMessage = `✅ Merci! Votre formulaire a été reçu (ID: ${newMemberId}). Vous allez être redirigé...`;
      this.form.reset();

      // Redirect to home after 2 seconds
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 2000);
    } catch (error: any) {
      console.error('Error submitting form:', error);
      this.errorMessage = error?.message || 'Erreur lors de l\'envoi du formulaire. Veuillez réessayer.';
    } finally {
      this.loading = false;
    }
  }
}
