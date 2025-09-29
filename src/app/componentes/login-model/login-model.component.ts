import { Component } from '@angular/core';
import {MatSlideToggleModule } from '@angular/material/slide-toggle'
import {MatAutocompleteModule} from '@angular/material/autocomplete'
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButton} from '@angular/material/button';
import { RouterOutlet } from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatChipsModule} from '@angular/material/chips';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { MatIconModule } from "@angular/material/icon";
import { AuthServiceService } from '../../services/auth-service.service';
import { NgForOf } from '@angular/common';
import { Router } from '@angular/router';
import { NotifyServiceService } from '../../services/notify-service.service';

@Component({
  selector: 'app-login-model',standalone: true,
  imports: [RouterOutlet, MatSlideToggleModule,
    MatAutocompleteModule, MatToolbarModule,
    MatCardModule, MatProgressBarModule,
     MatChipsModule, MatInputModule, 
     MatFormFieldModule, FormsModule,
      MatIconModule,MatButton,ReactiveFormsModule],
  templateUrl: './login-model.component.html',
  styleUrls: ['./login-model.component.css']
})
export class LoginModelComponent {
loginform !: FormGroup;
  personas: any;
 constructor( public fb :FormBuilder ,public authservice:AuthServiceService , public router:Router , public notify: NotifyServiceService){

 }
  
  hide: Boolean = true;
 ngOnInit(): void{
  this.loginform = this.fb.group({
    username:['',Validators.required],
    password:['',Validators.required]
  }
  )
 }

    ingresar() : void{
    if (this.loginform.invalid) return;

  this.authservice.loginUser(this.loginform.value).subscribe({
    next: resp => {

      this.authservice.setSession(resp);
      this.loginform.reset();
      this.router.navigate(['/user']);
      this.notify.success("entrada con exito")
   },
    error: err => {console.error('Error al logear:', err);      this.notify.error("se cometido un error al ingresar el usuario o la contrseña")

    }
  });
   }
}
