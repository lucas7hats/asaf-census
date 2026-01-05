import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MemberService } from '../../../core/services/member.service';
import { GeoService, Country, City } from '../../../core/services/geo.service';
import { Member, MemberCreateDTO } from '../../../core/models/member.model';
import { NgIconsModule } from '@ng-icons/core';
import { AutocompleteComponent, AutocompleteOption } from '../../../shared/components/autocomplete.component';
import { PhoneInputComponent } from '../../../shared/components/phone-input.component';
import {
  heroUser,
  heroMapPin,
  heroPhone,
  heroEnvelope,
  heroHeart,
  heroBriefcase,
  heroCamera,
  heroCheckCircle,
  heroExclamationCircle,
  heroArrowLeft
} from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-census-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgIconsModule,
    AutocompleteComponent,
    PhoneInputComponent
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <div class="container mx-auto px-4 py-8 max-w-4xl">
        <!-- Header -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mb-4">
            <ng-icon name="heroUser" class="h-8 w-8 text-white"></ng-icon>
          </div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">Formulaire de Recensement</h1>
          <p class="text-lg text-gray-600">Rejoignez la communaute ASAF</p>
        </div>

        <!-- Progress Indicator -->
        <div class="mb-8">
          <div class="flex justify-between items-center mb-4">
            <span class="text-sm font-medium text-gray-700">Progression</span>
            <span class="text-sm text-gray-500">{{ currentStep }}/6</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2">
            <div
              class="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
              [style.width.%]="(currentStep / 6) * 100"
            ></div>
          </div>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white rounded-2xl shadow-xl overflow-hidden">
          <!-- Status Messages -->
          <div *ngIf="successMessage" class="bg-green-50 border-l-4 border-green-400 p-4 mb-6">
            <div class="flex items-center">
              <ng-icon name="heroCheckCircle" class="h-5 w-5 text-green-400 mr-3"></ng-icon>
              <p class="text-green-700 font-medium">{{ successMessage }}</p>
            </div>
          </div>

          <div *ngIf="errorMessage" class="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
            <div class="flex items-center">
              <ng-icon name="heroExclamationCircle" class="h-5 w-5 text-red-400 mr-3"></ng-icon>
              <p class="text-red-700 font-medium">{{ errorMessage }}</p>
            </div>
          </div>

          <div class="p-8">
            <!-- Step 1: Identite -->
            <div *ngIf="currentStep === 1" class="space-y-6">
              <div class="text-center mb-6">
                <div class="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-4">
                  <ng-icon name="heroUser" class="h-6 w-6 text-orange-600"></ng-icon>
                </div>
                <h2 class="text-2xl font-bold text-gray-900">Informations Personnelles</h2>
                <p class="text-gray-600">Vos informations de base</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Sexe -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-3">Sexe *</label>
                  <div class="space-y-3">
                    <label class="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        [checked]="form.get('sexe')?.value === 'M'"
                        (change)="onSexeChange('M', $event.target.checked)"
                        class="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      />
                      <span class="text-gray-700 font-medium">Homme</span>
                    </label>
                    <label class="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        [checked]="form.get('sexe')?.value === 'F'"
                        (change)="onSexeChange('F', $event.target.checked)"
                        class="w-5 h-5 text-pink-600 bg-gray-100 border-gray-300 rounded focus:ring-pink-500 focus:ring-2"
                      />
                      <span class="text-gray-700 font-medium">Femme</span>
                    </label>
                  </div>
                  <p *ngIf="form.get('sexe')?.invalid && form.get('sexe')?.touched" class="text-red-500 text-sm mt-2">
                    Veuillez sélectionner votre sexe
                  </p>
                </div>

                <!-- Nom -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Nom *</label>
                  <input
                    type="text"
                    formControlName="nom"
                    placeholder="Ex: Dupont"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                  />
                  <p *ngIf="form.get('nom')?.invalid && form.get('nom')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>

                <!-- Prenoms -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Prenoms *</label>
                  <input
                    type="text"
                    formControlName="prenoms"
                    placeholder="Ex: Jean Marie"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                  />
                  <p *ngIf="form.get('prenoms')?.invalid && form.get('prenoms')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>

                <!-- Date de naissance -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Date de naissance *</label>
                  <div class="grid grid-cols-2 gap-3">
                    <select
                      formControlName="dateNaissanceMonth"
                      class="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                    >
                      <option value="">Mois</option>
                      <option value="1">Janvier</option>
                      <option value="2">Fevrier</option>
                      <option value="3">Mars</option>
                      <option value="4">Avril</option>
                      <option value="5">Mai</option>
                      <option value="6">Juin</option>
                      <option value="7">Juillet</option>
                      <option value="8">Aout</option>
                      <option value="9">Septembre</option>
                      <option value="10">Octobre</option>
                      <option value="11">Novembre</option>
                      <option value="12">Decembre</option>
                    </select>
                    <input
                      type="number"
                      formControlName="dateNaissanceDay"
                      placeholder="Jour"
                      min="1"
                      max="31"
                      class="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                    />
                  </div>
                  <p *ngIf="(form.get('dateNaissanceDay')?.invalid || form.get('dateNaissanceMonth')?.invalid) && (form.get('dateNaissanceDay')?.touched || form.get('dateNaissanceMonth')?.touched)" class="text-red-500 text-sm mt-1">
                    Date de naissance invalide
                  </p>
                </div>
              </div>
            </div>

            <!-- Step 2: Localisation -->
            <div *ngIf="currentStep === 2" class="space-y-6">
              <div class="text-center mb-6">
                <div class="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                  <ng-icon name="heroMapPin" class="h-6 w-6 text-green-600"></ng-icon>
                </div>
                <h2 class="text-2xl font-bold text-gray-900">Localisation</h2>
                <p class="text-gray-600">Ou habitez-vous ?</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Nationalite -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Nationalite *</label>
                  <app-autocomplete
                    placeholder="Rechercher un pays..."
                    [options]="nationalityOptions"
                    (optionSelected)="onNationalitySelected($event)"
                  ></app-autocomplete>
                  <input type="hidden" formControlName="nationalite" />
                  <p *ngIf="form.get('nationalite')?.invalid && form.get('nationalite')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>

                <!-- Pays de residence -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Pays de residence *</label>
                  <app-autocomplete
                    placeholder="Rechercher un pays..."
                    [options]="countryOptions"
                    (optionSelected)="onCountrySelected($event)"
                  ></app-autocomplete>
                  <input type="hidden" formControlName="paysResidence" />
                  <p *ngIf="form.get('paysResidence')?.invalid && form.get('paysResidence')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>

                <!-- Ville de residence -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Ville de residence *</label>
                  <app-autocomplete
                    placeholder="Rechercher une ville..."
                    [options]="cityOptions"
                    (optionSelected)="onCitySelected($event)"
                  ></app-autocomplete>
                  <input type="hidden" formControlName="villeResidence" />
                  <p *ngIf="form.get('villeResidence')?.invalid && form.get('villeResidence')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>
              </div>
            </div>

            <!-- Step 3: Contact -->
            <div *ngIf="currentStep === 3" class="space-y-6">
              <div class="text-center mb-6">
                <div class="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                  <ng-icon name="heroPhone" class="h-6 w-6 text-blue-600"></ng-icon>
                </div>
                <h2 class="text-2xl font-bold text-gray-900">Contact</h2>
                <p class="text-gray-600">Comment vous joindre</p>
              </div>

              <div class="space-y-6">
                <!-- Telephone -->
                <app-phone-input
                  label="Telephone *"
                  placeholder="6 12 34 56 78"
                  [hasError]="!!(form.get('telephone')?.invalid && form.get('telephone')?.touched)"
                  errorMessage="Ce champ est requis"
                  (phoneChange)="onPhoneChange($event)"
                ></app-phone-input>

                <!-- WhatsApp -->
                <app-phone-input
                  label="WhatsApp (optionnel)"
                  placeholder="6 12 34 56 78"
                  (phoneChange)="onWhatsappChange($event)"
                ></app-phone-input>

                <!-- Email -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <div class="relative">
                    <ng-icon name="heroEnvelope" class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"></ng-icon>
                    <input
                      type="email"
                      formControlName="email"
                      placeholder="votre.email@exemple.com"
                      class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                    />
                  </div>
                  <p *ngIf="form.get('email')?.invalid && form.get('email')?.touched" class="text-red-500 text-sm mt-1">
                    Veuillez entrer un email valide
                  </p>
                </div>
              </div>
            </div>

            <!-- Step 4: Familial -->
            <div *ngIf="currentStep === 4" class="space-y-6">
              <div class="text-center mb-6">
                <div class="inline-flex items-center justify-center w-12 h-12 bg-pink-100 rounded-full mb-4">
                  <ng-icon name="heroHeart" class="h-6 w-6 text-pink-600"></ng-icon>
                </div>
                <h2 class="text-2xl font-bold text-gray-900">Situation Familiale</h2>
                <p class="text-gray-600">Votre situation personnelle</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Situation matrimoniale -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Situation matrimoniale *</label>
                  <select
                    formControlName="situationMatrimoniale"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                  >
                    <option value="">-- Selectionner --</option>
                    <option value="Celibataire">Celibataire</option>
                    <option value="Marie(e)">Marie(e)</option>
                    <option value="Divorce(e)">Divorce(e)</option>
                    <option value="Veuf(ve)">Veuf(ve)</option>
                  </select>
                  <p *ngIf="form.get('situationMatrimoniale')?.invalid && form.get('situationMatrimoniale')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>

                <!-- Nombre d'enfants -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Nombre d'enfants *</label>
                  <select
                    formControlName="nombreEnfants"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                  >
                    <option value="0">0</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6+</option>
                  </select>
                  <p *ngIf="form.get('nombreEnfants')?.invalid && form.get('nombreEnfants')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>
              </div>
            </div>

            <!-- Step 5: Spirituel -->
            <div *ngIf="currentStep === 5" class="space-y-6">
              <div class="text-center mb-6">
                <div class="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
                  <ng-icon name="heroBriefcase" class="h-6 w-6 text-purple-600"></ng-icon>
                </div>
                <h2 class="text-2xl font-bold text-gray-900">Informations Spirituelles</h2>
                <p class="text-gray-600">Votre engagement dans l'eglise</p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Communaute religieuse -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Communaute religieuse *</label>
                  <select
                    formControlName="communauteReligieuse"
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                  >
                    <option value="">-- Selectionner --</option>
                    <option value="Catholique">Catholique</option>
                    <option value="Protestant">Protestant</option>
                    <option value="Evangelique">Evangelique</option>
                    <option value="Orthodoxe">Orthodoxe</option>
                    <option value="Autre">Autre</option>
                  </select>
                  <p *ngIf="form.get('communauteReligieuse')?.invalid && form.get('communauteReligieuse')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>

                <!-- Poste a l'eglise -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Poste a l'eglise (optionnel)</label>
                  <input
                    type="text"
                    formControlName="posteEglise"
                    placeholder="Ex: Diacre, Chantre..."
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                  />
                </div>

                <!-- Poste ASAF -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Poste a l'ASAF *</label>
                  <input
                    type="text"
                    formControlName="posteAsaf"
                    placeholder="Ex: Secretaire, Tresorier..."
                    class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                  />
                  <p *ngIf="form.get('posteAsaf')?.invalid && form.get('posteAsaf')?.touched" class="text-red-500 text-sm mt-1">
                    Ce champ est requis
                  </p>
                </div>
              </div>
            </div>

            <!-- Step 6: Final -->
            <div *ngIf="currentStep === 6" class="space-y-6">
              <div class="text-center mb-6">
                <div class="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-4">
                  <ng-icon name="heroCamera" class="h-6 w-6 text-orange-600"></ng-icon>
                </div>
                <h2 class="text-2xl font-bold text-gray-900">Finalisation</h2>
                <p class="text-gray-600">Quelques informations supplementaires</p>
              </div>

              <div class="space-y-6">
                <!-- Prestation de service -->
                <div class="bg-gray-50 p-6 rounded-xl">
                  <h3 class="text-lg font-semibold text-gray-900 mb-4">Prestation de service</h3>
                  <div class="flex items-center mb-4">
                    <input
                      type="checkbox"
                      formControlName="prestationService"
                      id="prestationService"
                      class="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
                    />
                    <label for="prestationService" class="ml-3 text-sm font-medium text-gray-700">
                      Je suis disponible pour une prestation de service
                    </label>
                  </div>
                  <div *ngIf="form.get('prestationService')?.value" class="ml-8">
                    <input
                      type="text"
                      formControlName="typePrestation"
                      placeholder="Ex: Infirmier, Enseignant, Comptable..."
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
                    />
                  </div>
                </div>

                <!-- Messages optionnels -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Mot a dire (optionnel)</label>
                    <textarea
                      formControlName="motADire"
                      placeholder="Un message pour la communaute..."
                      rows="3"
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200 resize-none"
                    ></textarea>
                  </div>
                  <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Sujet de priere (optionnel)</label>
                    <textarea
                      formControlName="sujetPriere"
                      placeholder="Un sujet de priere..."
                      rows="3"
                      class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200 resize-none"
                    ></textarea>
                  </div>
                </div>

                <!-- Photo -->
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">Photo d'identite *</label>
                  <div class="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-orange-400 transition duration-200">
                    <ng-icon name="heroCamera" class="h-12 w-12 text-gray-400 mx-auto mb-4"></ng-icon>
                    <input
                      type="file"
                      (change)="onFileSelected($event)"
                      accept="image/*"
                      class="hidden"
                      id="photoInput"
                    />
                    <label for="photoInput" class="cursor-pointer">
                      <span class="text-orange-600 font-medium hover:text-orange-700">Cliquez pour selectionner</span>
                      <span class="text-gray-500"> ou glissez-deposez</span>
                    </label>
                    <p class="text-gray-500 text-sm mt-2">Formats acceptes: JPG, PNG, GIF. Taille maximale: 5MB</p>
                  </div>
                  <p *ngIf="!photoFile" class="text-red-500 text-sm mt-1">
                    Une photo est requise
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="bg-gray-50 px-8 py-6 border-t border-gray-200">
            <div class="flex justify-between items-center">
              <button
                type="button"
                (click)="previousStep()"
                [disabled]="currentStep === 1"
                class="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 font-medium"
              >
                <ng-icon name="heroArrowLeft" class="h-5 w-5"></ng-icon>
                Precedent
              </button>

              <div class="text-sm text-gray-500">
                Etape {{ currentStep }} sur 6
              </div>

              <button
                *ngIf="currentStep < 6"
                type="button"
                (click)="nextStep()"
                class="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition duration-200 font-medium"
              >
                Suivant
              </button>

              <button
                *ngIf="currentStep === 6"
                type="submit"
                [disabled]="!form.valid || !photoFile || loading"
                class="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 font-medium"
              >
                <ng-icon name="heroCheckCircle" class="h-5 w-5"></ng-icon>
                {{ loading ? 'Envoi en cours...' : 'Soumettre le formulaire' }}
              </button>
            </div>
          </div>
        </form>

        <!-- Footer -->
        <div class="text-center mt-8 text-gray-600 text-sm">
          <p>Les champs marques avec * sont obligatoires</p>
          <p class="mt-2">
            <a routerLink="/" class="text-orange-600 hover:text-orange-700 font-medium">
              Retour a l'accueil
            </a>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class CensusFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private memberService = inject(MemberService);
  private geoService = inject(GeoService);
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

  currentStep = 1;
  loading = false;
  successMessage = '';
  errorMessage = '';
  photoFile: File | null = null;

  nationalityOptions: AutocompleteOption[] = [];
  countryOptions: AutocompleteOption[] = [];
  cityOptions: AutocompleteOption[] = [];

  ngOnInit() {
    this.loadGeoData();
  }

  private loadGeoData() {
    const countries = this.geoService.getCountries();
    this.nationalityOptions = countries.map(country => ({
      label: country.name,
      value: country.name,
      subtitle: country.phoneCode,
      icon: country.flag
    }));

    this.countryOptions = countries.map(country => ({
      label: country.name,
      value: country.name,
      subtitle: country.phoneCode,
      icon: country.flag
    }));

    const cities = this.geoService.getCities();
    this.cityOptions = cities.map(city => ({
      label: city.name,
      value: city.name,
      subtitle: city.country
    }));
  }

  nextStep() {
    if (this.currentStep < 6) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  onNationalitySelected(option: AutocompleteOption) {
    this.form.patchValue({ nationalite: option.value });
  }

  onCountrySelected(option: AutocompleteOption) {
    this.form.patchValue({ paysResidence: option.value });
  }

  onCitySelected(option: AutocompleteOption) {
    this.form.patchValue({ villeResidence: option.value });
  }

  onPhoneChange(phoneNumber: string) {
    this.form.patchValue({ telephone: phoneNumber });
  }

  onWhatsappChange(phoneNumber: string) {
    this.form.patchValue({ whatsapp: phoneNumber });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.photoFile = input.files[0];
    }
  }

  onSexeChange(sexe: string, checked: boolean) {
    if (checked) {
      this.form.patchValue({ sexe });
    } else if (this.form.get('sexe')?.value === sexe) {
      this.form.patchValue({ sexe: '' });
    }
  }

  async onSubmit() {
    if (this.form.valid && this.photoFile) {
      this.loading = true;
      this.successMessage = '';
      this.errorMessage = '';

      const formValue = this.form.value;

      // Prepare member data
      const memberData: MemberCreateDTO = {
        sexe: formValue.sexe as 'M' | 'F',
        nom: formValue.nom as string,
        prenoms: formValue.prenoms as string,
        nationalite: formValue.nationalite as string,
        paysResidence: formValue.paysResidence as string,
        villeResidence: formValue.villeResidence as string,
        telephone: formValue.telephone as string,
        whatsapp: formValue.whatsapp as string || '',
        email: formValue.email as string,
        situationMatrimoniale: formValue.situationMatrimoniale as string,
        nombreEnfants: parseInt(formValue.nombreEnfants as string),
        communauteReligieuse: formValue.communauteReligieuse as string,
        posteEglise: formValue.posteEglise as string || '',
        posteAsaf: formValue.posteAsaf as string,
        prestationService: formValue.prestationService as boolean
      };

      try {
        await this.memberService.createMember(memberData, this.photoFile);
        this.loading = false;
        this.successMessage = 'Votre inscription a été enregistrée avec succès !';
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 2000);
      } catch (error: any) {
        this.loading = false;
        this.errorMessage = 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.';
        console.error('Error submitting form:', error);
      }
    }
  }

  onReset() {
    this.form.reset();
    this.photoFile = null;
    this.currentStep = 1;
    this.successMessage = '';
    this.errorMessage = '';
  }
}
