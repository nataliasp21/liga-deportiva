import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  private usuariosService = inject(UsuariosService);

  usuario = '';
  email = '';
  password = '';
  tipo = 'normal';
  equipo = '';
  mensaje = '';
  error = '';

  registrar(): void {
    this.mensaje = '';
    this.error = '';
    const datos = { usuario: this.usuario, email: this.email, password: this.password, tipo: this.tipo, equipo: this.equipo };
    this.usuariosService.registrar(datos).subscribe({
      next: () => { this.mensaje = 'Usuario creado. Ya puedes iniciar sesión.'; },
      error: (e) => { this.error = e.error?.mensaje || 'No se pudo conectar con el servidor'; }
    });
  }
}