import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MemberService } from '../../../core/services/member.service';
import { MemberFilter } from '../../../core/models/member.model';
import { NgIconsModule } from '@ng-icons/core';

@Component({
  selector: 'app-members-list',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIconsModule],
  templateUrl: './members-list.component.html'
})
export class MembersListComponent implements OnInit {
  private memberService = inject(MemberService);

  members$ = this.memberService.members$;
  loading$ = this.memberService.loading$;
  uniqueCountries: string[] = [];

  private currentFilter: MemberFilter = {};

  ngOnInit(): void {
    this.memberService.loadMembers();
    this.memberService.members$.subscribe(members => {
      const countries = new Set(members.map(m => m.paysResidence));
      this.uniqueCountries = Array.from(countries).sort();
    });
  }

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.currentFilter.search = target.value;
    this.memberService.loadMembers(this.currentFilter);
  }

  onFilterChange(filterType: string, event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target.value || undefined;

    if (filterType === 'statut') {
      this.currentFilter.statut = value;
    } else if (filterType === 'sexe') {
      this.currentFilter.sexe = value;
    } else if (filterType === 'pays') {
      this.currentFilter.pays = value;
    }

    this.memberService.loadMembers(this.currentFilter);
  }

  getStatusClass(status: string): string {
    const classes: Record<string, string> = {
      actif: 'bg-green-100 text-green-800',
      inactif: 'bg-gray-100 text-gray-800',
      en_attente: 'bg-yellow-100 text-yellow-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }

  async deleteMember(memberId: string): Promise<void> {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce membre ?')) {
      await this.memberService.deleteMember(memberId);
    }
  }
}
