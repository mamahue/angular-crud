import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
@Injectable({
  providedIn: 'root'
})
export class UserServiceService {
 private API_SERVER="https://basiccrud-app-production.up.railway.app/user/";
  private userType: string | null = null;

  constructor( private httpclient:HttpClient , @Inject(PLATFORM_ID) private platformId: object ) { }
public getinfo(id: number): Observable<any> {
    return this.httpclient.get(this.API_SERVER + id + "/");
  }

  public getallinfo(): Observable<any> {
    return this.httpclient.get(this.API_SERVER + "list/");
  }

  public deleteuser(id:number): Observable<any> {
    return this.httpclient.delete(this.API_SERVER +"delete/"+ id+"/");
  }
   public updateuser(id:number,user:any): Observable<any> {
    return this.httpclient.put(this.API_SERVER+"update/"+id,user);
  }
}
