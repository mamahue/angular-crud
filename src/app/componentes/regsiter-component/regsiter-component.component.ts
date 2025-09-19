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
import {FormsModule} from '@angular/forms';
import { MatIconModule } from "@angular/material/icon";
import { MatCard } from "@angular/material/card";
import { MatCardHeader, MatCardTitle, MatCardContent, MatCardActions} from "@angular/material/card";

@Component({
  selector: 'app-regsiter-component',
  imports: [RouterOutlet, MatSlideToggleModule, MatAutocompleteModule,
    MatToolbarModule, MatButton,
    MatProgressBarModule,
    MatChipsModule, MatInputModule, MatFormFieldModule, FormsModule, MatIconModule, MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardActions],
  templateUrl: './regsiter-component.component.html',
  styleUrl: './regsiter-component.component.css'
})
export class RegsiterComponentComponent {
hide : boolean= true;

}
