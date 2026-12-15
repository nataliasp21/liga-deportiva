import { Component, OnInit, inject } from '@angular/core';
import { DatosService } from '../../services/datos.service';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-index-usuario',
  standalone: true,
  imports: [],
  templateUrl: './index-usuario.component.html',
  styleUrl: './index-usuario.component.css'
})
export class IndexUsuarioComponent implements OnInit {
  private datos = inject(DatosService);
  sesion = inject(UsuariosService).obtenerSesion();
  ficha: any = null;        // mi ficha de jugador
  companeros: any[] = [];   // jugadores de mi equipo

  ngOnInit(): void {
    this.datos.listar('jugadores', this.sesion?.usuario).subscribe((lista) => {
      this.ficha = lista[0] ?? null;
      if (this.ficha) {
        this.datos.listar('jugadores').subscribe((todos) => {
          this.companeros = todos.filter((j) => j.equipo === this.ficha.equipo);
        });
      }
    });
  }
}