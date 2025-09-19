import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButton} from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { NgIf } from '@angular/common';
import { RouterLinkActive } from '@angular/router';
import { AuthServiceService } from './services/auth-service.service'; 

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , MatToolbarModule,MatButton ,MatSidenavModule,MatIconModule,MatListModule , RouterLinkActive ,RouterLink ,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'FrontCrudBasic';
   
constructor( public authservice:AuthServiceService){

 }
ngOnInit() {
  console.log('Roles:', this.authservice.getRoles());
  console.log('isLoggedIn:', this.authservice.isLoggedIn);
  console.log('isUser:', this.authservice.isUser);
  console.log('isAdmin:', this.authservice.isAdmin);
}
}