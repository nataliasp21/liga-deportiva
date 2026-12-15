import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})

export class RegistroComponent {
  usuario = '';
  email = '';
  password = '';
  tipo = 'normal';
  equipo = '';
  mensaje = '';
  error = '';

  registrar(): void{
    console.log('Registrar', this.usuario, this.tipo);
  }
}
