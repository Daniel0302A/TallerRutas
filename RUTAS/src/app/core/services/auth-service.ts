import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLogged = false;

  logIn(){
    this.isLogged = true;
  }

  logOut(){
    this.isLogged = false;
  }

  obtenerEstado(): boolean{
    return this.isLogged
  }
}
