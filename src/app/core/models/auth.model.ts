export interface AuthUser {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: 'super_admin' | 'admin' | 'editor' | 'viewer';
  createdAt?: Date;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export const ROLES = {
  SUPER_ADMIN: ['*'],
  ADMIN: [
    'read:all',
    'write:members',
    'export',
    'generate_cards',
    'manage_posts'
  ],
  EDITOR: ['read:all', 'write:members'],
  VIEWER: ['read:all']
};
