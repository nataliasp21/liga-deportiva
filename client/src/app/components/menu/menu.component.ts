import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  private usuarios = inject(UsuariosService);
  private router = inject(Router);

  get sesion() { return this.usuarios.obtenerSesion(); }

  salir(): void {
    this.usuarios.cerrarSesion();
    this.router.navigate(['/']);
  }
}