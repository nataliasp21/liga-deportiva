import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DatosService {
  private http = inject(HttpClient);

  //GET /api/<recurso>, opcionalmente solo lo de un usuario
  listar(recurso: string, usuario?: string): Observable<any[]> {
    const q = usuario ? '?usuario=' + encodeURIComponent(usuario) : '';
    return this.http.get<any[]>('/api/' + recurso + q);
  }
  //POST /api/<recurso>
  crear(recurso: string, datos: any): Observable<any> {
    return this.http.post('/api/' + recurso, datos);
  }
  //DELETE /api/<recurso>/<id>
  eliminar(recurso: string, id: number | string): Observable<any> {
    return this.http.delete('/api/' + recurso + '/' + id);
  }
}