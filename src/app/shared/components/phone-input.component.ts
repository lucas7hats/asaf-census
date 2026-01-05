import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIconsModule } from '@ng-icons/core';
import { heroChevronDown } from '@ng-icons/heroicons/outline';
import { GeoService, Country } from '../../core/services/geo.service';

@Component({
  selector: 'app-phone-input',
  standalone: true,
  imports: [CommonModule, FormsModule, NgIconsModule],
  template: `
    <div class="relative">
      <label class="block text-sm font-semibold text-gray-700 mb-2">{{ label }}</label>

      <div class="flex">
        <!-- Country Code Selector -->
        <div class="relative">
          <button
            type="button"
            (click)="toggleDropdown()"
            class="flex items-center gap-2 px-3 py-3 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50 hover:bg-gray-100 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
          >
            <span class="text-lg">{{ selectedCountry?.flag }}</span>
            <span class="text-sm font-medium text-gray-700">{{ selectedCountry?.phoneCode }}</span>
            <ng-icon name="heroChevronDown" class="h-4 w-4 text-gray-400"></ng-icon>
          </button>

          <!-- Dropdown -->
          <div
            *ngIf="showDropdown"
            class="absolute z-50 w-64 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
          >
            <div
              *ngFor="let country of countries"
              (click)="selectCountry(country)"
              class="flex items-center px-4 py-3 hover:bg-orange-50 cursor-pointer border-b border-gray-100 last:border-b-0"
            >
              <span class="text-lg mr-3">{{ country.flag }}</span>
              <div class="flex-1">
                <div class="font-medium text-gray-900">{{ country.name }}</div>
                <div class="text-sm text-gray-500">{{ country.phoneCode }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Phone Number Input -->
        <input
          type="tel"
          [placeholder]="placeholder"
          [(ngModel)]="phoneNumber"
          (ngModelChange)="onPhoneChange($event)"
          class="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200"
          [class.border-red-300]="hasError"
        />
      </div>

      <!-- Error Message -->
      <p *ngIf="hasError && errorMessage" class="text-red-500 text-sm mt-1">
        {{ errorMessage }}
      </p>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class PhoneInputComponent implements OnInit {
  @Input() label = 'Téléphone';
  @Input() placeholder = '6 12 34 56 78';
  @Input() hasError = false;
  @Input() errorMessage = '';
  @Input() initialCountry = 'France';

  @Output() phoneChange = new EventEmitter<string>();
  @Output() countryChange = new EventEmitter<Country>();

  countries: Country[] = [];
  selectedCountry: Country | null = null;
  showDropdown = false;
  phoneNumber = '';

  constructor(private geoService: GeoService) {}

  ngOnInit() {
    this.countries = this.geoService.getCountries();
    this.selectedCountry = this.geoService.getCountryByName(this.initialCountry) || this.countries[0];
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  selectCountry(country: Country) {
    this.selectedCountry = country;
    this.showDropdown = false;
    this.countryChange.emit(country);
    this.emitFullPhoneNumber();
  }

  onPhoneChange(value: string) {
    this.phoneNumber = value;
    this.emitFullPhoneNumber();
  }

  private emitFullPhoneNumber() {
    if (this.selectedCountry && this.phoneNumber) {
      const fullNumber = `${this.selectedCountry.phoneCode} ${this.phoneNumber.replace(/\s/g, '')}`;
      this.phoneChange.emit(fullNumber);
    } else {
      this.phoneChange.emit('');
    }
  }
}