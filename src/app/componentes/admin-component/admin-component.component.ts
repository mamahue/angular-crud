import { Component, inject, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Route, Router, RouterOutlet } from '@angular/router';
import {MatTableModule} from '@angular/material/table';
import { UserServiceService } from '../../services/user-service.service';
import { isPlatformBrowser } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { AuthServiceService } from '../../services/auth-service.service';
import { NotifyServiceService } from '../../services/notify-service.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-admin-component',
  imports: [RouterOutlet ,MatTableModule ,MatButton,MatProgressSpinnerModule,NgIf],
  templateUrl: './admin-component.component.html',
  styleUrl: './admin-component.component.css',standalone: true
})



export class AdminComponentComponent {
constructor(
           public UserService :UserServiceService, @Inject(PLATFORM_ID) 
           private platformId: Object , 
           public authservice: AuthServiceService,public router:Router, public notify:NotifyServiceService
) {
             this.isBrowser = isPlatformBrowser(this.platformId);

    }
     loading =false;

deleteUser(id:number) {
if (isPlatformBrowser(this.platformId)) {

    if (id) {
      this.UserService.deleteuser(id).subscribe({
        next: (res) => {  this.user = this.user.filter((u: any) => u.id !== id); this.notify.warning("eliminado con exito") 
},
        error: (err) => {console.error('Error al traer usuario:', err); this.notify.error("'Error al eliminar usuario ❌'")
        }  ,

        
      });
    } else {
      console.warn('No se encontró ID en el token');
    }
  }}
  showDeleteWarning() {
  this.notify.warning('¿Estás seguro de eliminar este usuario? ⚠️');
}
editUser(id:number) {
if (isPlatformBrowser(this.platformId)) {

    if (id) {
      this.UserService.getinfo(id).subscribe({
        next: (res) =>  {
              console.log("Usuario traído:", res); // 👈 para ver si viene type o typeUser

       this.router.navigate(['/register', id]); this.notify.success("usuario editado con exito")
        } ,
        error: (err) => console.error('Error al traer usuario:', err),
        
      });
    } else {
      console.warn('No se encontró ID en el token');
    }
}}
  isBrowser: any;
  user:any;

displayedColumns: string[] = ['id', 'name', 'username', 'email','rol','actions'];
    ngOnInit(): void {
  if (isPlatformBrowser(this.platformId)) {
    const token = localStorage.getItem('token');
    if (token) {
           this.loading =true;
      this.UserService.getallinfo().subscribe({
        next: (res) => {
          this.user = res; this.loading = false;
        },
        error: (err) => console.error('Error a los usuarios:', err)
      });
    }
  }
     }
    }
  


