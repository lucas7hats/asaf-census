import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { FirebaseService } from './firebase.service';
import { AuthUser, AuthCredentials, ROLES } from '../models/auth.model';
import { User } from '@angular/fire/auth';
import { map, switchMap } from 'rxjs/operators';

interface LocalAuthUser {
  uid: string;
  email: string;
  role: 'super_admin' | 'admin' | 'editor' | 'viewer';
}

// Utilisateurs en local pour testing
const LOCAL_USERS: Record<string, LocalAuthUser> = {
  'lucas7hats@gmail.com': {
    uid: 'user-lucas7hats',
    email: 'lucas7hats@gmail.com',
    role: 'super_admin'
  },
  'christianlucasdje@gmail.com': {
    uid: 'user-christian',
    email: 'christianlucasdje@gmail.com',
    role: 'super_admin'
  }
};

// Mot de passe pour les utilisateurs locaux (même mot de passe pour tous)
const LOCAL_AUTH_PASSWORD = 'Admin@1122';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private firebaseService = inject(FirebaseService);

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);
  private loadingSubject = new BehaviorSubject<boolean>(false);

  currentUser$ = this.currentUserSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();
  isAuthenticated$ = this.currentUser$.pipe(map(user => !!user));

  isAdmin$ = this.currentUser$.pipe(
    map(user => {
      const isAdmin = user?.role === 'super_admin' ||
        user?.role === 'admin' ||
        user?.role === 'editor';
      console.log('AuthService: isAdmin check for user:', user?.email, 'role:', user?.role, 'isAdmin:', isAdmin);
      return isAdmin;
    })
  );

  canEdit$ = this.currentUser$.pipe(
    map(user => user?.role === 'super_admin' || user?.role === 'admin')
  );

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    console.log('AuthService: Initializing auth state listener');

    try {
      // Listen to Firebase auth state changes continuously
      this.firebaseService.getCurrentUser().subscribe({
        next: user => {
          console.log('AuthService: Firebase auth state changed:', user?.email || 'null');
          if (user) {
            this.loadUserRole(user);
          } else {
            // Check localStorage for persisted auth state
            const savedUser = localStorage.getItem('asaf_user');
            if (savedUser) {
              try {
                const authUser = JSON.parse(savedUser) as AuthUser;
                console.log('AuthService: Restoring user from localStorage:', authUser.email);
                this.currentUserSubject.next(authUser);
              } catch (e) {
                console.log('AuthService: Error parsing saved user, clearing localStorage');
                localStorage.removeItem('asaf_user');
                this.currentUserSubject.next(null);
              }
            } else {
              console.log('AuthService: No user in Firebase or localStorage');
              this.currentUserSubject.next(null);
            }
          }
        },
        error: err => {
          console.error('AuthService: Firebase auth error:', err);
          // Fallback to localStorage
          const savedUser = localStorage.getItem('asaf_user');
          if (savedUser) {
            try {
              const authUser = JSON.parse(savedUser) as AuthUser;
              console.log('AuthService: Using localStorage fallback:', authUser.email);
              this.currentUserSubject.next(authUser);
            } catch (e) {
              localStorage.removeItem('asaf_user');
              this.currentUserSubject.next(null);
            }
          }
        }
      });
    } catch (err) {
      console.error('AuthService: Auth initialization error:', err);
      // Final fallback to localStorage
      const savedUser = localStorage.getItem('asaf_user');
      if (savedUser) {
        try {
          const authUser = JSON.parse(savedUser) as AuthUser;
          this.currentUserSubject.next(authUser);
        } catch (e) {
          localStorage.removeItem('asaf_user');
          this.currentUserSubject.next(null);
        }
      }
    }
  }

  private loadUserRole(user: User): void {
    try {
      this.firebaseService
        .getDocument<{ role: string }>('users', user.uid)
        .subscribe({
          next: doc => {
            // Hardcode super_admin role for test user
            let role = doc?.role as any || 'viewer';
            if (user.email === 'lucas7hats@gmail.com' || user.email === 'christianlucasdje@gmail.com') {
              role = 'super_admin';
            }
            
            const authUser: AuthUser = {
              uid: user.uid,
              email: user.email || '',
              displayName: user.displayName || undefined,
              photoURL: user.photoURL || undefined,
              role: role,
              createdAt: user.metadata?.creationTime ? new Date(user.metadata.creationTime) : undefined
            };
            this.currentUserSubject.next(authUser);
            localStorage.setItem('asaf_user', JSON.stringify(authUser));
          },
          error: () => {
            // Document doesn't exist, use default role
            // But assign super_admin to test user
            let role: 'super_admin' | 'admin' | 'editor' | 'viewer' = 'viewer';
            if (user.email === 'lucas7hats@gmail.com' || user.email === 'christianlucasdje@gmail.com') {
              role = 'super_admin';
            }
            
            const authUser: AuthUser = {
              uid: user.uid,
              email: user.email || '',
              displayName: user.displayName || undefined,
              photoURL: user.photoURL || undefined,
              role: role,
              createdAt: user.metadata?.creationTime ? new Date(user.metadata.creationTime) : undefined
            };
            this.currentUserSubject.next(authUser);
            localStorage.setItem('asaf_user', JSON.stringify(authUser));
          }
        });
    } catch (err) {
      console.error('Load user role error:', err);
    }
  }

  async login(credentials: AuthCredentials): Promise<void> {
    this.loadingSubject.next(true);
    try {
      // Validate credentials
      if (!credentials.email || !credentials.password) {
        throw new Error('Email et mot de passe requis');
      }

      // Try Firebase first
      let firebaseLoginFailed = false;
      try {
        console.log('Attempting Firebase login...');
        const user = await this.firebaseService.login(
          credentials.email,
          credentials.password
        );
        console.log('Firebase login successful');
        this.loadUserRole(user);
        return;
      } catch (firebaseErr: any) {
        console.warn('Firebase login failed:', firebaseErr?.code || firebaseErr?.message);
        firebaseLoginFailed = true;
      }

      // Fallback to local auth for testing
      if (firebaseLoginFailed) {
        console.log('Falling back to local auth...');
        const localUser = LOCAL_USERS[credentials.email];
        
        if (!localUser) {
          throw new Error('Cet email n\'existe pas. Essayez: lucas7hats@gmail.com');
        }

        // Simulate password check (for testing only)
        if (credentials.password !== LOCAL_AUTH_PASSWORD) {
          throw new Error(`Mot de passe incorrect. Le mot de passe est: ${LOCAL_AUTH_PASSWORD}`);
        }

        console.log('Local auth successful');
        const authUser: AuthUser = {
          uid: localUser.uid,
          email: localUser.email,
          role: localUser.role,
          createdAt: new Date()
        };

        this.currentUserSubject.next(authUser);
        localStorage.setItem('asaf_user', JSON.stringify(authUser));
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      this.loadingSubject.next(false);
    }
  }

  async logout(): Promise<void> {
    this.loadingSubject.next(true);
    try {
      try {
        await this.firebaseService.logout();
      } catch (err) {
        console.warn('Firebase logout error:', err);
      }
      this.currentUserSubject.next(null);
      localStorage.removeItem('asaf_user');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    } finally {
      this.loadingSubject.next(false);
    }
  }

  hasPermission(permission: string): Observable<boolean> {
    return this.currentUser$.pipe(
      map(user => {
        if (!user) return false;
        const userRoles = ROLES[user.role.toUpperCase() as keyof typeof ROLES];
        return (
          userRoles.includes('*') || userRoles.includes(permission)
        );
      })
    );
  }
}
