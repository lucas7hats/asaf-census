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
    console.log('🔄 Loading members...');
    this.loadingSubject.next(true);

    // For now, use mock data to test the UI
    const mockMembers: Member[] = [
      {
        id: '1',
        nom: 'Dupont',
        prenoms: 'Jean',
        nomComplet: 'Jean Dupont',
        email: 'jean@example.com',
        telephone: '+2250102030405',
        whatsapp: '+2250102030405',
        sexe: 'M',
        nationalite: 'Ivoirienne',
        paysResidence: 'Côte d\'Ivoire',
        villeResidence: 'Abidjan',
        situationMatrimoniale: 'Célibataire',
        nombreEnfants: 0,
        communauteReligieuse: 'Catholique',
        posteEglise: 'Laïc',
        posteAsaf: 'Président',
        statut: 'actif',
        prestationService: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        nom: 'Martin',
        prenoms: 'Marie',
        nomComplet: 'Marie Martin',
        email: 'marie@example.com',
        telephone: '+2250607080910',
        whatsapp: '+2250607080910',
        sexe: 'F',
        nationalite: 'Ivoirienne',
        paysResidence: 'Côte d\'Ivoire',
        villeResidence: 'Bouaké',
        situationMatrimoniale: 'Mariée',
        nombreEnfants: 2,
        communauteReligieuse: 'Protestante',
        posteEglise: 'Diacre',
        posteAsaf: 'Secrétaire',
        statut: 'actif',
        prestationService: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '3',
        nom: 'Dubois',
        prenoms: 'Pierre',
        nomComplet: 'Pierre Dubois',
        email: 'pierre@example.com',
        telephone: '+2251112131415',
        whatsapp: '+2251112131415',
        sexe: 'M',
        nationalite: 'Française',
        paysResidence: 'France',
        villeResidence: 'Paris',
        situationMatrimoniale: 'Marié',
        nombreEnfants: 1,
        communauteReligieuse: 'Catholique',
        posteEglise: 'Laïc',
        posteAsaf: 'Trésorier',
        statut: 'actif',
        prestationService: false,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    console.log('📊 Using mock members:', mockMembers.length, 'members');

    // Calculate stats on all members (unfiltered)
    this.calculateStats(mockMembers);

    let filtered = mockMembers;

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
    this.loadingSubject.next(false);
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

    const memberData: any = {
      ...data,
      nomComplet,
      searchKeywords,
      statut: (data as any).statut || 'actif'
    };

    if (photoFile) {
      memberData.photoUrl = photoUrl;
      memberData.photoPath = photoPath;
    }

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

  private createTestMembers(): void {
    const testMembers: MemberCreateDTO[] = [
      {
        nom: 'Dupont',
        prenoms: 'Jean',
        email: 'jean@example.com',
        telephone: '+2250102030405',
        whatsapp: '+2250102030405',
        sexe: 'M',
        nationalite: 'Ivoirienne',
        paysResidence: 'Côte d\'Ivoire',
        villeResidence: 'Abidjan',
        situationMatrimoniale: 'Célibataire',
        nombreEnfants: 0,
        communauteReligieuse: 'Catholique',
        posteEglise: 'Laïc',
        posteAsaf: 'Président',
        prestationService: true
      },
      {
        nom: 'Martin',
        prenoms: 'Marie',
        email: 'marie@example.com',
        telephone: '+2250607080910',
        whatsapp: '+2250607080910',
        sexe: 'F',
        nationalite: 'Ivoirienne',
        paysResidence: 'Côte d\'Ivoire',
        villeResidence: 'Bouaké',
        situationMatrimoniale: 'Mariée',
        nombreEnfants: 2,
        communauteReligieuse: 'Protestante',
        posteEglise: 'Diacre',
        posteAsaf: 'Secrétaire',
        prestationService: true
      },
      {
        nom: 'Dubois',
        prenoms: 'Pierre',
        email: 'pierre@example.com',
        telephone: '+2251112131415',
        whatsapp: '+2251112131415',
        sexe: 'M',
        nationalite: 'Française',
        paysResidence: 'France',
        villeResidence: 'Paris',
        situationMatrimoniale: 'Marié',
        nombreEnfants: 1,
        communauteReligieuse: 'Catholique',
        posteEglise: 'Laïc',
        posteAsaf: 'Trésorier',
        prestationService: false
      },
      {
        nom: 'Laurent',
        prenoms: 'Sophie',
        email: 'sophie@example.com',
        telephone: '+2251617181920',
        whatsapp: '+2251617181920',
        sexe: 'F',
        nationalite: 'Belge',
        paysResidence: 'Belgique',
        villeResidence: 'Bruxelles',
        situationMatrimoniale: 'Célibataire',
        nombreEnfants: 0,
        communauteReligieuse: 'Protestante',
        posteEglise: 'Pasteur',
        posteAsaf: 'Vice-Présidente',
        prestationService: true
      },
      {
        nom: 'Ben Ali',
        prenoms: 'Ahmed',
        email: 'ahmed@example.com',
        telephone: '+2162122232425',
        whatsapp: '+2162122232425',
        sexe: 'M',
        nationalite: 'Tunisienne',
        paysResidence: 'Tunisie',
        villeResidence: 'Tunis',
        situationMatrimoniale: 'Marié',
        nombreEnfants: 3,
        communauteReligieuse: 'Musulmane',
        posteEglise: 'Laïc',
        posteAsaf: 'Membre',
        prestationService: true
      }
    ];

    // Create members one by one
    let created = 0;
    testMembers.forEach(member => {
      this.createMember(member).then(() => {
        created++;
        if (created === testMembers.length) {
          // Reload members after all test data is created
          setTimeout(() => this.loadMembers(), 1000);
        }
      }).catch((error: any) => {
        console.error('Error creating test member:', error);
      });
    });
  }
}
