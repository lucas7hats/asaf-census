export interface Post {
  id: string;
  type: 'asaf' | 'eglise' | 'fonction';
  titre: string;
  description?: string;
  hierarchie?: number;
  actif: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PostCreateDTO {
  type: 'asaf' | 'eglise' | 'fonction';
  titre: string;
  description?: string;
  hierarchie?: number;
}
