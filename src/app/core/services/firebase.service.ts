import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  docData,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  getDocs,
  Query,
  orderBy,
  limit,
  startAfter,
  QueryConstraint
} from '@angular/fire/firestore';
import {
  Storage,
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject
} from '@angular/fire/storage';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from '@angular/fire/auth';
import { Observable, BehaviorSubject, from, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private firestore = inject(Firestore);
  private storage = inject(Storage);
  private auth = inject(Auth);

  // Firestore collection helpers
  getCollection<T>(collectionName: string): Observable<T[]> {
    try {
      const collectionRef = collection(this.firestore, collectionName);
      return collectionData(collectionRef, { idField: 'id' }) as Observable<T[]>;
    } catch (err) {
      console.warn(`Error getting collection ${collectionName}:`, err);
      return new Observable(observer => {
        observer.next([]);
        observer.complete();
      });
    }
  }

  getCollectionWithQuery<T>(
    collectionName: string,
    constraints: QueryConstraint[]
  ): Observable<T[]> {
    try {
      const collectionRef = collection(this.firestore, collectionName);
      const q = query(collectionRef, ...constraints);
      return collectionData(q, { idField: 'id' }) as Observable<T[]>;
    } catch (err) {
      console.warn(`Error getting collection ${collectionName} with query:`, err);
      return new Observable(observer => {
        observer.next([]);
        observer.complete();
      });
    }
  }

  getDocument<T>(collectionName: string, docId: string): Observable<T> {
    try {
      const docRef = doc(this.firestore, `${collectionName}/${docId}`);
      return docData(docRef, { idField: 'id' }) as Observable<T>;
    } catch (err) {
      console.warn(`Error getting document ${collectionName}/${docId}:`, err);
      return throwError(() => err);
    }
  }

  async addDocument<T>(collectionName: string, data: any): Promise<string> {
    try {
      const collectionRef = collection(this.firestore, collectionName);
      const docRef = await addDoc(collectionRef, {
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return docRef.id;
    } catch (err) {
      console.warn(`Error adding document to ${collectionName}:`, err);
      throw err;
    }
  }

  async updateDocument(
    collectionName: string,
    docId: string,
    data: any
  ): Promise<void> {
    try {
      const docRef = doc(this.firestore, `${collectionName}/${docId}`);
      await updateDoc(docRef, { ...data, updatedAt: new Date() });
    } catch (err) {
      console.warn(
        `Error updating document ${collectionName}/${docId}:`,
        err
      );
      throw err;
    }
  }

  async deleteDocument(collectionName: string, docId: string): Promise<void> {
    try {
      const docRef = doc(this.firestore, `${collectionName}/${docId}`);
      await deleteDoc(docRef);
    } catch (err) {
      console.warn(
        `Error deleting document ${collectionName}/${docId}:`,
        err
      );
      throw err;
    }
  }

  async uploadFile(
    path: string,
    file: File
  ): Promise<{ url: string; path: string }> {
    try {
      const fileRef = ref(this.storage, path);
      await uploadBytes(fileRef, file);
      const url = await getDownloadURL(fileRef);
      return { url, path };
    } catch (err) {
      console.warn(`Error uploading file ${path}:`, err);
      throw err;
    }
  }

  async deleteFile(path: string): Promise<void> {
    try {
      const fileRef = ref(this.storage, path);
      await deleteObject(fileRef);
    } catch (err) {
      console.warn(`Error deleting file ${path}:`, err);
      throw err;
    }
  }

  // Auth methods
  async register(email: string, password: string): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        this.auth,
        email,
        password
      );
      return userCredential.user;
    } catch (err) {
      console.warn('Error registering user:', err);
      throw err;
    }
  }

  async login(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(
        this.auth,
        email,
        password
      );
      return userCredential.user;
    } catch (err) {
      console.warn('Error logging in:', err);
      throw err;
    }
  }

  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
    } catch (err) {
      console.warn('Error logging out:', err);
      throw err;
    }
  }

  getCurrentUser(): Observable<User | null> {
    return new Observable<User | null>(observer => {
      try {
        const unsubscribe = onAuthStateChanged(this.auth, (user) => {
          observer.next(user);
        }, (error) => {
          console.warn('Firebase auth state change error:', error);
          observer.error(error);
        });

        // Return cleanup function
        return () => {
          console.log('FirebaseService: Unsubscribing from auth state changes');
          unsubscribe();
        };
      } catch (err) {
        console.warn('Error setting up auth state listener:', err);
        observer.error(err);
        return () => {}; // Empty cleanup function
      }
    });
  }

  isAuthenticated(): Observable<boolean> {
    return this.getCurrentUser().pipe(map(user => !!user));
  }
}
