import { Component } from '@angular/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButton } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterOutlet } from '@angular/router';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatChipsModule} from '@angular/material/chips';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatIconModule } from "@angular/material/icon";
import { MatCard } from "@angular/material/card";
import { MatCardHeader, MatCardTitle, MatCardContent, MatCardActions} from "@angular/material/card";
import { RegisterserviceService } from '../../services/registerservice.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-regsiter-component',
  imports: [RouterOutlet, MatSlideToggleModule, MatAutocompleteModule,
    MatToolbarModule, MatButton,
    MatProgressBarModule,
    MatChipsModule, MatInputModule,
     MatFormFieldModule, FormsModule, MatIconModule,
      MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardActions,ReactiveFormsModule],
  templateUrl: './regsiter-component.component.html',
  styleUrl: './regsiter-component.component.css'
  
})
export class RegsiterComponentComponent {
hide : boolean= true;
registerform !: FormGroup;
  personas: any;
 constructor( public fb :FormBuilder ,public registerservice:RegisterserviceService , public router:Router){

 }
  
 ngOnInit(): void{
  this.registerform = this.fb.group({
    name:['',Validators.required],
    username:['',Validators.required],
        email:['',Validators.required]
,    password:['',Validators.required]
,    type:['',Validators.required]

  }
  )
 }

    ingresar() : void{
    if (this.registerform.invalid) return;

  this.registerservice.registerUer(this.registerform.value).subscribe({
    next: resp => {

      this.registerservice.setSession(resp);
      this.registerform.reset();
      this.router.navigate(['/user']);

    },
    error: err => console.error('Error al logear:', err)
  });
   }
}
