import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FirebaseService } from './firebase.service';
import { Post, PostCreateDTO } from '../models/post.model';
import { orderBy } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private firebaseService = inject(FirebaseService);
  private collectionName = 'posts';

  private postsSubject = new BehaviorSubject<Post[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);

  posts$ = this.postsSubject.asObservable();
  loading$ = this.loadingSubject.asObservable();

  asafPosts$ = this.posts$.pipe(
    map(posts => posts.filter(p => p.type === 'asaf'))
  );
  eglisePosts$ = this.posts$.pipe(
    map(posts => posts.filter(p => p.type === 'eglise'))
  );
  fonctionPosts$ = this.posts$.pipe(
    map(posts => posts.filter(p => p.type === 'fonction'))
  );

  loadPosts(): void {
    this.loadingSubject.next(true);
    this.firebaseService
      .getCollectionWithQuery<Post>(this.collectionName, [
        orderBy('hierarchie', 'asc')
      ])
      .subscribe(
        posts => {
          this.postsSubject.next(posts);
          this.loadingSubject.next(false);
        },
        error => {
          console.error('Error loading posts:', error);
          this.loadingSubject.next(false);
        }
      );
  }

  async createPost(data: PostCreateDTO): Promise<string> {
    const postData: Post = {
      id: '',
      ...data,
      actif: true
    };
    return this.firebaseService.addDocument(this.collectionName, postData);
  }

  async updatePost(postId: string, data: Partial<Post>): Promise<void> {
    await this.firebaseService.updateDocument(
      this.collectionName,
      postId,
      data
    );
    this.loadPosts();
  }

  async deletePost(postId: string): Promise<void> {
    await this.firebaseService.deleteDocument(this.collectionName, postId);
    this.loadPosts();
  }
}
