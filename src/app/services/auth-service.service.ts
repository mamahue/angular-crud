import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
 private API_SERVER="https://basiccrud-app-production.up.railway.app/auth/login/";
private memoryId: number | null = null;


  constructor( private httpclient:HttpClient , @Inject(PLATFORM_ID) private platformId: object ) { }
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'User';
  public loginUser(User:any):Observable<any>{
            
       
    return this.httpclient.post(this.API_SERVER,User  );
    
  }
  

  
  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
  setSession(resp: any): void {

     localStorage.setItem(this.TOKEN_KEY, resp.token);


  const userData = {
    username: resp.username,
    role: resp.type  ,
    id: resp.id
  };
     
  localStorage.setItem(this.USER_KEY, JSON.stringify(userData));
  
  }

  getUser(): any {
    if (!this.isBrowser) return null;

    const user = localStorage.getItem(this.USER_KEY);
    if (!user || user === 'undefined' || user === 'null') return null;

    try {
      return JSON.parse(user);
    } catch {
      return null;
    }
  }

   getType(): string | null {
    return localStorage.getItem('type');
  }
 getId(): number | null {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      if (!token) return null;

      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.id || null;
      } catch {
        return null;
      }
    }
    return null; // en SSR nunca hay localStorage
  }

  


 isLoggedIn(): boolean {
  if (isPlatformBrowser(this.platformId)) {
    return !!localStorage.getItem('token');
  }
  return false;
}

 isAdmin(): boolean {
  if (isPlatformBrowser(this.platformId)) {
    const rawUser = localStorage.getItem(this.USER_KEY);
    if (!rawUser) return false;

    try {
      const user = JSON.parse(rawUser);
      return user?.role === 'Admin';
    } catch (e) {
      console.error("Error parseando usuario", e);
      return false;
    }
  }
  return false;
}

 

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}
