import { Injectable } from '@angular/core';
import { AuthServiceService } from './auth-service.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class UserGuardService {

  constructor( private authService : AuthServiceService , private router : Router) { }

  canActivate(): boolean {
    if(this.authService.isAdmin()){
      return true;
    }

    this.router.navigate(['/']);
    return false
  }

}

