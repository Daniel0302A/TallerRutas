import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot} from "@angular/router";
import { AuthService } from "../services/auth-service";

@Injectable({
  providedIn: "root"
})

export class authGuard implements CanActivate{
  
  constructor(private router: Router, private service: AuthService){}

  canActivate(): boolean{
    const isLogged: boolean = this.service.obtenerEstado()

    if(!isLogged){
      this.router.navigate(['/'])
      return false
    }

    return true
  }
} 