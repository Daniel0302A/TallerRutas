import { Component, SimpleChanges } from '@angular/core';
import { ServicioAPI } from '../../../core/services/servicio-api';
import { OnInit, OnChanges, OnDestroy } from '@angular/core';
import { post } from '../../../core/types/tiposPost';

@Component({
  selector: 'app-post-component',
  standalone: false,
  templateUrl: './post-component.html',
  styleUrl: './post-component.scss'
})
export class PostComponent implements OnInit, OnChanges, OnDestroy{
  posts: post[] = []

  constructor(private servicioApi: ServicioAPI){
    console.log("post funciona")
  }

    ngOnInit(): void {
        this.servicioApi.getPosts().subscribe({
          next: (res) => {
            this.posts = res
          },
          error: () => {

          },
          complete() {
              
          },
        })
    }

    ngOnChanges(changes: SimpleChanges): void {
        
    }

    ngOnDestroy(): void {
        
    }
}
