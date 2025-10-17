import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  standalone: false,
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss'
})
export class NavBar {
  constructor(private auth: AuthService, private router: Router){}

  login(){
    this.auth.logIn()
    console.log(this.auth.obtenerEstado())
  }

  logout(){
    this.auth.logOut()
    console.log(this.auth.obtenerEstado())
    this.router.navigate(['/'])
  }

  getAuth(): AuthService{
    return this.auth
  } 

  redirectToPost(): void {
    console.log(this.auth.obtenerEstado())
    this.router.navigate(['posts'])
  }

  redirectToHome(): void {
    console.log(this.auth.obtenerEstado())
    this.router.navigate([''])
  }
}
