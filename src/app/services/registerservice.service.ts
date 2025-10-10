import { HttpClient } from '@angular/common/http';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class RegisterserviceService {
 private API_SERVER="https://basiccrud-app-production.up.railway.app/auth/register/";
  private readonly TOKEN_KEY = 'token';
    private readonly USER_KEY = 'User';
      private userType: string | null = null;



  constructor( private httpclient : HttpClient , @Inject(PLATFORM_ID) private isplatformid: object) { }

  public registerUer (user:any): Observable<any>{
  return this.httpclient.post(this.API_SERVER,user , this.userType= user.type);


  }
  setSession(resp: any): void {

     localStorage.setItem(this.TOKEN_KEY, resp.token);

  // Guardar el usuario completo con username y role/type
  const userData = {
    username: resp.username,
    role: resp.type   // 👈 aquí guardas el rol que viene de Spring
  };

  localStorage.setItem(this.USER_KEY, JSON.stringify(userData));
  
  }
}
