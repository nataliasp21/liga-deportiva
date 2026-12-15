import { Component, AfterViewInit } from '@angular/core';
declare const bootstrap: any;

@Component({
  selector: 'app-jugadores',
  standalone: true,
  imports: [],
  templateUrl: './jugadores.component.html',
  styleUrl: './jugadores.component.css'
})

export class JugadoresComponent implements AfterViewInit{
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
  
  //Ficha de jugador
  const modal = document.getElementById('modalJugador');
  if (modal) {
    modal.addEventListener('show.bs.modal', (evento: any) => {
      const boton = evento.relatedTarget;
      const campos: Record<string, string> = {
        jugNombre: 'nombre', jugEquipo: 'equipo', jugPosicion: 'posicion',
        jugEdad: 'edad', jugAltura: 'altura', jugStats: 'stats'
      };
      Object.entries(campos).forEach(([id, dato]) => {
        document.getElementById(id)!.textContent = boton.dataset[dato];
      });
    });
  }
  }
}
