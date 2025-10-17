import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { post } from '../types/tiposPost';


@Injectable({
  providedIn: 'root'
})
export class ServicioAPI {
  constructor(private http: HttpClient){}

  getPosts():Observable<post[]> {
    const apiUrl = "https://jsonplaceholder.typicode.com/posts"
    return this.http.get<post[]>(apiUrl).pipe(
      map((posts) => {
        return posts.map((post) => ({
          userId: post.userId,
          id: post.id,
          title: post.title,
          body: post.body
        }))
      })
    )
  }
}
