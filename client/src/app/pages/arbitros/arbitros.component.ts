import { AfterViewInit, Component } from '@angular/core';
declare const bootstrap: any;

@Component({
  selector: 'app-arbitros',
  standalone: true,
  imports: [],
  templateUrl: './arbitros.component.html',
  styleUrl: './arbitros.component.css'
})
export class ArbitrosComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    //Buscador
    const buscador = document.getElementById('buscador') as HTMLInputElement | null;
    if (buscador) {
      buscador.addEventListener('input', () => {
        const texto = buscador.value.toLowerCase();
        document.querySelectorAll('.elemento').forEach((el) => {
          const coincide = (el.textContent ?? '').toLowerCase().includes(texto);
          el.classList.toggle('d-none', !coincide);
        });
      });
    }

    //Ficha de árbitro
    const modal = document.getElementById('modalArbitro');
    if (modal) {
      modal.addEventListener('show.bs.modal', (evento: any) => {
        const boton = evento.relatedTarget;
        // clave: id del hueco en el modal; valor: nombre del data-* del botón
        const campos: Record<string, string> = {
          arbNombre: 'nombre', arbDeporte: 'deporte', arbNivel: 'nivel',
          arbExperiencia: 'experiencia', arbPartidos: 'partidos', arbFormacion: 'formacion'
        };
        Object.entries(campos).forEach(([id, dato]) => {
          const destino = document.getElementById(id);
          if (destino) destino.textContent = boton.dataset[dato];
        });
      });
    }
  }
}