import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private usuariosService = inject(UsuariosService);
  private router = inject(Router);

  usuario = '';
  password = '';
  error = '';

  // Página a la que vamos según el tipo de usuario
  private rutas: Record<string, string> = {
    admin: '/administrador', normal: '/usuario', capitan: '/capitan', arbitro: '/arbitro'
  };

  iniciarSesion(): void {
    this.error = '';
    this.usuariosService.login(this.usuario, this.password).subscribe({
      next: (u) => {
        this.usuariosService.guardarSesion(u);
        this.router.navigate([this.rutas[u.tipo]]);
      },
      error: (e) => { this.error = e.error?.mensaje || 'No se pudo conectar con el servidor'; }
    });
  }
}