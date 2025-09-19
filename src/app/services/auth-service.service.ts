import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
 private API_SERVER="http://localhost:8080/auth/login/";

  constructor( private httpclient:HttpClient) { }
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'user';
  public loginUser(User:any):Observable<any>{
    return this.httpclient.post(this.API_SERVER,User);
  }
  setSession(resp: any): void {
    localStorage.setItem(this.TOKEN_KEY, resp.token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(resp.user));
  }

  getUser(): any {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  getRoles(): string[] {
    return this.getUser()?.roles || [];
  }
 isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }
  isAdmin(): boolean {
    return this.isLoggedIn() && this.getRoles().includes('Admin');
  }

  isUser(): boolean {
           return this.isLoggedIn() && this.getRoles().includes('Admin') || this.getRoles().includes('User');
  }

 

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}
