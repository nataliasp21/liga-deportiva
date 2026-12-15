import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatosService } from '../../services/datos.service';

@Component({
  selector: 'app-index-administrador',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './index-administrador.component.html',
  styleUrl: './index-administrador.component.css'
})
export class IndexAdministradorComponent implements OnInit {
  private datos = inject(DatosService);

  pestana = 'equipos';   // pestaña visible: equipos, jugadores o arbitros
  equipos: any[] = [];
  jugadores: any[] = [];
  arbitros: any[] = [];
  nuevoEquipo: any = { nombre: '', competicion: '', capitan: '' };
  nuevoJugador: any = { nombre: '', equipo: '', posicion: '', edad: null };
  nuevoArbitro: any = { nombre: '', deporte: '', nivel: '', experiencia: null };

  ngOnInit(): void { this.cargarTodo(); }

  cargarTodo(): void {
    this.datos.listar('equipos').subscribe((l) => this.equipos = l);
    this.datos.listar('jugadores').subscribe((l) => this.jugadores = l);
    this.datos.listar('arbitros').subscribe((l) => this.arbitros = l);
  }

  // Crea un elemento en 'equipos', 'jugadores' o 'arbitros' y recarga las listas
  crear(recurso: string, objeto: any): void {
    this.datos.crear(recurso, objeto).subscribe(() => { this.limpiar(recurso); this.cargarTodo(); });
  }

  eliminar(recurso: string, id: number | string): void {
    this.datos.eliminar(recurso, id).subscribe(() => this.cargarTodo());
  }

  limpiar(recurso: string): void {
    if (recurso === 'equipos') this.nuevoEquipo = { nombre: '', competicion: '', capitan: '' };
    if (recurso === 'jugadores') this.nuevoJugador = { nombre: '', equipo: '', posicion: '', edad: null };
    if (recurso === 'arbitros') this.nuevoArbitro = { nombre: '', deporte: '', nivel: '', experiencia: null };
  }
}