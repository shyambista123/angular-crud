import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  postsCount = signal(0);

  updatePostCount(count: number) {
    this.postsCount.set(count);
  }

  private http = inject(HttpClient);

  private url = environment.apiBaseUrl;

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.url}/posts`);
  }

  addPost(reqBody: Post): Observable<Post> {
    return this.http.post<Post>(`${this.url}/posts`, reqBody);
  }

  deletePost(id: string | number): Observable<Post> {
    return this.http.delete<Post>(`${this.url}/posts/${id}`)
  }

  getPostById(id: string | number): Observable<Post> {
    return this.http.get<Post>(`${this.url}/posts/${id}`);
  }

  updatePost(reqBody: Post, id: string | number) {
    return this.http.put<Post>(`${this.url}/posts/${id}`, reqBody);
  }
}