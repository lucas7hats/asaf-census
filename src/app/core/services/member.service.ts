import { Injectable, inject } from '@angular/core';
import {
  query,
  where,
  orderBy,
  limit,
  getDocs,
  collection,
  getCountFromServer
} from '@angular/fire/firestore';
import {
  BehaviorSubject,
  Observable,
  combineLatest,
  from,
  map,
  switchMap
} from 'rxjs';
import { FirebaseService } from './firebase.service';
import {
  Member,
  MemberCreateDTO,
  MemberFilter,
  MemberStats
} from '../models/member.model';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private firebaseService = inject(FirebaseService);
  private collectionName = 'members';

  private membersSubject = new BehaviorSubject<Member[]>([]);
  private selectedMemberSubject = new BehaviorSubject<Member | null>(null);
  private statsSubject = new BehaviorSubject<MemberStats | null>(null);
  private loadingSubject = new BehaviorSubject<boolean>(false);

  members$ = this.membersSubject.asObservable();
  selectedMember$ = this.selectedMemberSubject.asObservable();
  stats$ = this.statsSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();

  loadMembers(filter?: MemberFilter): void {
    this.loadingSubject.next(true);
    this.firebaseService
      .getCollectionWithQuery<Member>(this.collectionName, [
        orderBy('createdAt', 'desc')
      ])
      .subscribe(
        members => {
          let filtered = members;

          if (filter?.search) {
            const searchLower = filter.search.toLowerCase();
            filtered = filtered.filter(
              m =>
                m.nomComplet.toLowerCase().includes(searchLower) ||
                m.email.toLowerCase().includes(searchLower) ||
                m.telephone.includes(searchLower)
            );
          }

          if (filter?.statut) {
            filtered = filtered.filter(m => m.statut === filter.statut);
          }

          if (filter?.pays) {
            filtered = filtered.filter(m => m.paysResidence === filter.pays);
          }

          if (filter?.posteAsaf) {
            filtered = filtered.filter(m => m.posteAsaf === filter.posteAsaf);
          }

          if (filter?.sexe) {
            filtered = filtered.filter(m => m.sexe === filter.sexe);
          }

          this.membersSubject.next(filtered);
          this.calculateStats(filtered);
          this.loadingSubject.next(false);
        },
        error => {
          console.error('Error loading members:', error);
          this.loadingSubject.next(false);
        }
      );
  }

  getMemberById(memberId: string): Observable<Member> {
    return this.firebaseService.getDocument<Member>(
      this.collectionName,
      memberId
    );
  }

  selectMember(memberId: string): void {
    this.getMemberById(memberId).subscribe(member => {
      this.selectedMemberSubject.next(member);
    });
  }

  async createMember(data: MemberCreateDTO, photoFile?: File): Promise<string> {
    let photoUrl: string | undefined;
    let photoPath: string | undefined;

    if (photoFile) {
      const result = await this.firebaseService.uploadFile(
        `members/${Date.now()}_${photoFile.name}`,
        photoFile
      );
      photoUrl = result.url;
      photoPath = result.path;
    }

    const nomComplet = `${data.prenoms} ${data.nom}`;
    const searchKeywords = this.generateSearchKeywords(nomComplet, data.email);

    const memberData = {
      ...data,
      nomComplet,
      photoUrl,
      photoPath,
      searchKeywords,
      statut: 'actif'
    };

    return this.firebaseService.addDocument(this.collectionName, memberData);
  }

  async updateMember(
    memberId: string,
    data: Partial<Member>,
    photoFile?: File
  ): Promise<void> {
    let updates = { ...data };

    if (photoFile) {
      const result = await this.firebaseService.uploadFile(
        `members/${Date.now()}_${photoFile.name}`,
        photoFile
      );
      updates.photoUrl = result.url;
      updates.photoPath = result.path;
    }

    if (data.prenoms || data.nom) {
      const existingMember = await this.getMemberById(memberId).toPromise();
      const nom = data.nom || existingMember?.nom || '';
      const prenoms = data.prenoms || existingMember?.prenoms || '';
      updates.nomComplet = `${prenoms} ${nom}`;
    }

    await this.firebaseService.updateDocument(
      this.collectionName,
      memberId,
      updates
    );
    this.loadMembers();
  }

  async deleteMember(memberId: string): Promise<void> {
    const member = await this.getMemberById(memberId).toPromise();
    if (member?.photoPath) {
      await this.firebaseService.deleteFile(member.photoPath);
    }
    await this.firebaseService.deleteDocument(this.collectionName, memberId);
    this.loadMembers();
  }

  private calculateStats(members: Member[]): void {
    const stats: MemberStats = {
      totalMembers: members.length,
      activeMembers: members.filter(m => m.statut === 'actif').length,
      inactiveMembers: members.filter(m => m.statut === 'inactif').length,
      maleCount: members.filter(m => m.sexe === 'M').length,
      femaleCount: members.filter(m => m.sexe === 'F').length,
      byCountry: {},
      byPost: {},
      byStatus: {}
    };

    members.forEach(m => {
      stats.byCountry[m.paysResidence] =
        (stats.byCountry[m.paysResidence] || 0) + 1;
      stats.byPost[m.posteAsaf] = (stats.byPost[m.posteAsaf] || 0) + 1;
      stats.byStatus[m.statut] = (stats.byStatus[m.statut] || 0) + 1;
    });

    this.statsSubject.next(stats);
  }

  private generateSearchKeywords(nomComplet: string, email: string): string[] {
    return nomComplet
      .split(' ')
      .concat(email.split('@')[0])
      .map(k => k.toLowerCase())
      .filter(Boolean);
  }
}
