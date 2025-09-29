import { Component } from '@angular/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButton } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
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
import { UserServiceService } from '../../services/user-service.service';
import { AuthServiceService } from '../../services/auth-service.service';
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
  isEdit = false;
userId?: number;

 constructor( public fb :FormBuilder ,public registerservice:RegisterserviceService
   , public router:Router , public userservie:UserServiceService , public authservice:AuthServiceService,private route: ActivatedRoute){

 }
  
 ngOnInit(): void{
  this.registerform = this.fb.group({
    id: [null], 
    name:['',Validators.required],
    username:['',Validators.required],
        email:['',Validators.required]
,    password:['',Validators.required]
,    type:['',Validators.required]

  }
  
  )
  const idFromRoute = this.route.snapshot.paramMap.get('id');

  // 2️⃣ si no hay id en la ruta, tomamos el id del usuario logueado (caso perfil)
  const id = idFromRoute ? +idFromRoute : this.authservice.getId();

  if (id) {
    this.isEdit = true;
    this.userId = id;
    this.userservie.getinfo(this.userId).subscribe(user => {
      this.registerform.patchValue(user); // precarga los datos en el form
    });
  }
 }


   
onSubmit() {
 if (this.registerform.invalid) return;

  if (this.isEdit && this.userId) {
    this.userservie.updateuser(this.userId, this.registerform.value).subscribe({
      next: resp => {
        console.log('Usuario actualizado:', resp);
        this.registerform.reset();
        this.router.navigate(['/user']); // redirige a lista de usuarios
      },
      error: err => console.error('Error al actualizar:', err)
    });
  } else {
    this.registerservice.registerUer(this.registerform.value).subscribe({
      next: resp => {
              this.authservice.setSession(resp);

        console.log('Usuario registrado:', resp);
        this.registerform.reset();
        this.router.navigate(['/user']);
      },
      error: err => console.error('Error al registrar:', err)
    });
  }
}
}
