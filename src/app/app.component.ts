import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButton} from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { isPlatformBrowser, NgIf } from '@angular/common';
import { RouterLinkActive } from '@angular/router';
import { AuthServiceService } from './services/auth-service.service'; 
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthorisetojkenService } from './services/authorisetojken.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet , MatToolbarModule,MatButton ,MatSidenavModule,MatIconModule,MatListModule , RouterLinkActive ,RouterLink ,NgIf ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'FrontCrudBasic';
     isBrowser = false;

constructor(@Inject(PLATFORM_ID) private  platformId: Object, public authservice:AuthServiceService ){

 }
 
ngOnInit() {

    this.isBrowser = isPlatformBrowser(this.platformId)

}


}