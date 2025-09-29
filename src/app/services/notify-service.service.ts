import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
@Injectable({
  providedIn: 'root'
})
export class NotifyServiceService {

  constructor(private snackBar: MatSnackBar) { }
 private show(message: string, panelClass: string, duration: number = 3000) {
    this.snackBar.open(message, 'Cerrar', {
      duration,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: [panelClass]
    });
  }

  success(message: string) {
    this.show(message, 'success-snackbar');
  }

  error(message: string) {
    this.show(message, 'error-snackbar', 5000);
  }

  warning(message: string) {
    this.show(message, 'warning-snackbar', 4000);
  }

  info(message: string) {
    this.show(message, 'info-snackbar');
  }
  
}

