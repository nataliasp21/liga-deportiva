import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UsuariosService } from '../services/usuarios.service';

export const rolGuard: CanActivateFn = (route) => {
  const sesion = inject(UsuariosService).obtenerSesion();
  if (sesion && sesion.tipo === route.data['rol']) {
    return true;
  }
  inject(Router).navigate(['/login']);
  return false;
};