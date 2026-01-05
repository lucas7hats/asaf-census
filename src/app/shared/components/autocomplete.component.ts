import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { NgIconsModule } from '@ng-icons/core';
import { heroMagnifyingGlass, heroMapPin } from '@ng-icons/heroicons/outline';

export interface AutocompleteOption {
  value: string;
  label: string;
  subtitle?: string;
  icon?: string;
}

@Component({
  selector: 'app-autocomplete',
  standalone: true,
  imports: [CommonModule, FormsModule, NgIconsModule],
  template: `
    <div class="relative">
      <div class="relative">
        <ng-icon
          name="heroMagnifyingGlass"
          class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
        ></ng-icon>
        <input
          type="text"
          [placeholder]="placeholder"
          [(ngModel)]="searchQuery"
          (input)="onInputChange($event)"
          (focus)="showDropdown = true"
          (blur)="onBlur()"
          class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition duration-200 bg-white"
          autocomplete="off"
        />
      </div>

      <!-- Dropdown -->
      <div
        *ngIf="showDropdown && filteredOptions.length > 0"
        class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
      >
        <div
          *ngFor="let option of filteredOptions; let i = index"
          (mousedown)="selectOption(option)"
          class="flex items-center px-4 py-3 hover:bg-orange-50 cursor-pointer border-b border-gray-100 last:border-b-0"
        >
          <div *ngIf="option.icon" class="flex-shrink-0 mr-3">
            <span class="text-lg">{{ option.icon }}</span>
          </div>
          <ng-icon
            *ngIf="!option.icon"
            name="heroMapPin"
            class="flex-shrink-0 mr-3 h-5 w-5 text-gray-400"
          ></ng-icon>
          <div class="flex-1">
            <div class="font-medium text-gray-900">{{ option.label }}</div>
            <div *ngIf="option.subtitle" class="text-sm text-gray-500">{{ option.subtitle }}</div>
          </div>
        </div>
      </div>

      <!-- No results -->
      <div
        *ngIf="showDropdown && searchQuery && filteredOptions.length === 0"
        class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 text-center text-gray-500"
      >
        Aucun résultat trouvé
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AutocompleteComponent implements OnInit, OnDestroy {
  @Input() placeholder = 'Rechercher...';
  @Input() options: AutocompleteOption[] = [];
  @Input() debounceTime = 300;

  @Output() optionSelected = new EventEmitter<AutocompleteOption>();
  @Output() searchChange = new EventEmitter<string>();

  searchQuery = '';
  showDropdown = false;
  filteredOptions: AutocompleteOption[] = [];

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  ngOnInit() {
    this.searchSubject
      .pipe(
        debounceTime(this.debounceTime),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(query => {
        this.filterOptions(query);
        this.searchChange.emit(query);
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onInputChange(event: any) {
    const query = event.target.value;
    this.searchQuery = query;
    this.searchSubject.next(query);
  }

  onBlur() {
    // Delay hiding dropdown to allow for option selection
    setTimeout(() => {
      this.showDropdown = false;
    }, 200);
  }

  selectOption(option: AutocompleteOption) {
    this.searchQuery = option.label;
    this.showDropdown = false;
    this.optionSelected.emit(option);
  }

  private filterOptions(query: string) {
    if (!query) {
      this.filteredOptions = this.options.slice(0, 10); // Show first 10 options
      return;
    }

    const lowerQuery = query.toLowerCase();
    this.filteredOptions = this.options
      .filter(option =>
        option.label.toLowerCase().includes(lowerQuery) ||
        (option.subtitle && option.subtitle.toLowerCase().includes(lowerQuery))
      )
      .slice(0, 10); // Limit to 10 results
  }
}