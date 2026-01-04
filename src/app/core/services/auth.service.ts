import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { FirebaseService } from './firebase.service';
import { AuthUser, AuthCredentials, ROLES } from '../models/auth.model';
import { User } from '@angular/fire/auth';
import { map, switchMap } from 'rxjs/operators';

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
    map(
      user =>
        user?.role === 'super_admin' ||
        user?.role === 'admin' ||
        user?.role === 'editor'
    )
  );

  canEdit$ = this.currentUser$.pipe(
    map(user => user?.role === 'super_admin' || user?.role === 'admin')
  );

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    this.firebaseService.getCurrentUser().subscribe(user => {
      if (user) {
        // Récupérer le rôle depuis Firestore
        this.loadUserRole(user);
      } else {
        this.currentUserSubject.next(null);
      }
    });
  }

  private loadUserRole(user: User): void {
    this.firebaseService
      .getDocument<{ role: string }>('users', user.uid)
      .subscribe(
        doc => {
          const authUser: AuthUser = {
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || undefined,
            photoURL: user.photoURL || undefined,
            role: (doc?.role as any) || 'viewer',
            createdAt: user.metadata?.creationTime ? new Date(user.metadata.creationTime) : undefined
          };
          this.currentUserSubject.next(authUser);
        },
        () => {
          // Document doesn't exist, use default role
          const authUser: AuthUser = {
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || undefined,
            photoURL: user.photoURL || undefined,
            role: 'viewer',
            createdAt: user.metadata?.creationTime ? new Date(user.metadata.creationTime) : undefined
          };
          this.currentUserSubject.next(authUser);
        }
      );
  }

  async login(credentials: AuthCredentials): Promise<void> {
    this.loadingSubject.next(true);
    try {
      const user = await this.firebaseService.login(
        credentials.email,
        credentials.password
      );
      this.loadUserRole(user);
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
      await this.firebaseService.logout();
      this.currentUserSubject.next(null);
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
