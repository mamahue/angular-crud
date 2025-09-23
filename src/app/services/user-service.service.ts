import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class UserServiceService {
 private API_SERVER="http://localhost:8080/user/";
  private userType: string | null = null;

  constructor( private httpclient:HttpClient , @Inject(PLATFORM_ID) private platformId: object ) { }
public  getinfo(id:number):Observable<any>{
   const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
    return this.httpclient.get(this.API_SERVER+id+"/",{ headers });
  }
}
