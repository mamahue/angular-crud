import { Router, RouterOutlet } from '@angular/router';
import {ChangeDetectionStrategy, Component, Inject, PLATFORM_ID} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { UserServiceService } from '../../services/user-service.service';
import { NgIf } from '@angular/common';
import { NgFor } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { AuthServiceService } from '../../services/auth-service.service';
@Component({
  selector: 'app-user-component',standalone: true,
  imports: [RouterOutlet ,MatButtonModule,MatCardModule,MatButton ,NgIf ],
  templateUrl: './user-component.component.html',
  styleUrl: './user-component.component.css'
})
export class UserComponentComponent {
  user: any;
  isBrowser: boolean;
personas: any;
  private router: Router = new Router;

constructor(
           public UserService :UserServiceService, @Inject(PLATFORM_ID) private platformId: Object , public authservice: AuthServiceService
) {
             this.isBrowser = isPlatformBrowser(this.platformId);

    }
    ngOnInit(): void {
if (isPlatformBrowser(this.platformId)) {
    const id = this.authservice.getId();

    if (id) {
      this.UserService.getinfo(id).subscribe({
        next: (res) => this.user=res,
        error: (err) => console.error('Error al traer usuario:', err),
        
      });
    } else {
      console.warn('No se encontró ID en el token');
    }
  }

}
Actulizar(id:number) {
if (isPlatformBrowser(this.platformId)) {
    const id = this.authservice.getId();

    if (id) {
      this.UserService.getinfo(id).subscribe({
        next: (res) =>   this.router.navigate(['/register', id]),
        error: (err) => console.error('Error al traer usuario:', err),
        
      });
    } else {
      console.warn('No se encontró ID en el token');
    }
}}
}

