import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.model';


@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private http = inject(HttpClient);
  private url = '/api/usuarios';

  //POST al servidor para crear un usuario
  registrar(datos: any): Observable<any> {
    return this.http.post(this.url + '/registro', datos);
  }

  //POST al servidor para rescatar el usuario si los datos son correctos
  login(usuario: string, password: string): Observable<Usuario> {
    return this.http.post<Usuario>(this.url + '/login', { usuario, password });
  }

  //Datos de sesión: se guardan en el navegador mientras la pestaña esté abierta
  guardarSesion(usuario: Usuario): void {
    sessionStorage.setItem('sesion', JSON.stringify(usuario));
  }
  obtenerSesion(): Usuario | null {
    const datos = sessionStorage.getItem('sesion');
    return datos ? JSON.parse(datos) : null;
  }
  cerrarSesion(): void {
    sessionStorage.removeItem('sesion');
  }
}