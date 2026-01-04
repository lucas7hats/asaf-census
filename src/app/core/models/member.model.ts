export interface Member {
  id: string;
  // Identité
  sexe: 'M' | 'F';
  nom: string;
  prenoms: string;
  nomComplet: string;
  dateNaissance: { day: number; month: number }; // sans année
  age?: number;

  // Localisation
  nationalite: string;
  paysResidence: string;
  villeResidence: string;
  coordinates?: { lat: number; lng: number };

  // Contact
  telephone: string;
  whatsapp: string;
  email: string;

  // Familial
  situationMatrimoniale:
    | 'Célibataire'
    | 'Marié(e)'
    | 'Divorcé(e)'
    | 'Veuf(ve)';
  dateMariage?: string;
  nombreEnfants: number;
  detailsEnfants?: { age: number; sexe: string }[];

  // Spirituel
  communauteReligieuse: string;
  posteEglise: string;
  dateIntegrationAsaf: string;
  posteAsaf: string;

  // Engagement
  prestationService: boolean;
  typePrestation?: string;
  motADire?: string;
  sujetPriere?: string;

  // Métadonnées
  photoUrl?: string;
  photoPath?: string;
  carteUrl?: string;
  carteExpiration?: string;
  statut: 'actif' | 'inactif' | 'en_attente';
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  source: 'formulaire' | 'admin';

  // Indexation
  searchKeywords?: string[];
  countryIndex?: string;
  regionIndex?: string;
}

export interface MemberCreateDTO {
  sexe: string;
  nom: string;
  prenoms: string;
  nationalite: string;
  paysResidence: string;
  villeResidence: string;
  telephone: string;
  whatsapp: string;
  email: string;
  situationMatrimoniale: string;
  nombreEnfants: number;
  communauteReligieuse: string;
  posteEglise: string;
  posteAsaf: string;
  prestationService: boolean;
}

export interface MemberFilter {
  search?: string;
  statut?: string;
  pays?: string;
  posteAsaf?: string;
  sexe?: string;
}

export interface MemberStats {
  totalMembers: number;
  activeMembers: number;
  inactiveMembers: number;
  maleCount: number;
  femaleCount: number;
  byCountry: Record<string, number>;
  byPost: Record<string, number>;
  byStatus: Record<string, number>;
}
