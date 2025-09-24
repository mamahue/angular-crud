import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatTableModule} from '@angular/material/table';
import { UserServiceService } from '../../services/user-service.service';
import { isPlatformBrowser } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { AuthServiceService } from '../../services/auth-service.service';
@Component({
  selector: 'app-admin-component',
  imports: [RouterOutlet ,MatTableModule ,MatButton],
  templateUrl: './admin-component.component.html',
  styleUrl: './admin-component.component.css',standalone: true
})



export class AdminComponentComponent {
constructor(
           public UserService :UserServiceService, @Inject(PLATFORM_ID) private platformId: Object , public authservice: AuthServiceService
) {
             this.isBrowser = isPlatformBrowser(this.platformId);

    }
deleteUser(arg0: any) {
if (isPlatformBrowser(this.platformId)) {
    const id = this.authservice.getId();

    if (id) {
      this.UserService.deleteuser(id).subscribe({
        next: (res) => console.log(res),
        error: (err) => console.error('Error al traer usuario:', err),
        
      });
    } else {
      console.warn('No se encontró ID en el token');
    }
  }}
editUser(_t66: any) {
throw new Error('Method not implemented.');
}
  isBrowser: any;
  user:any;

displayedColumns: string[] = ['id', 'name', 'username', 'email','rol','actions'];
    ngOnInit(): void {
       const token = (typeof window !== 'undefined') ? localStorage.getItem('token') : null;
console.log('Token en interceptor:', token);
      this.UserService.getallinfo().subscribe({
        next: (res) => {
                this.user = res
        },
        error: (err) => {
          console.error('Error a los  usuario:', err);
        }
      }); 
     }
    }
  


