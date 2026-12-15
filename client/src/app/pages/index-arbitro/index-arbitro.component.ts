import { Component, OnInit, inject } from '@angular/core';
import { DatosService } from '../../services/datos.service';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-index-arbitro',
  standalone: true,
  imports: [],
  templateUrl: './index-arbitro.component.html',
  styleUrl: './index-arbitro.component.css'
})
export class IndexArbitroComponent implements OnInit {
  private datos = inject(DatosService);
  sesion = inject(UsuariosService).obtenerSesion();
  ficha: any = null;

  ngOnInit(): void {
    this.datos.listar('arbitros', this.sesion?.usuario).subscribe((lista) => {
      this.ficha = lista[0] ?? null;
    });
  }
}