import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
declare const bootstrap: any;


@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})

export class InicioComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    //Carrusel
  const carrusel = document.getElementById('carruselNoticias');
  if (carrusel) {
    new bootstrap.Carousel(carrusel, { ride: 'carousel' });
    carrusel.addEventListener('slid.bs.carousel', (evento: any) => {
      document.getElementById('contador')!.textContent = String(evento.to + 1);
    });
  }

  //Calendario
   document.querySelectorAll('.dia-calendario').forEach((dia) => {
    dia.addEventListener('shown.bs.collapse', () => console.log('Calendario ABIERTO: ' + dia.id));
    dia.addEventListener('hidden.bs.collapse', () => console.log('Calendario CERRADO: ' + dia.id));
  });

  //Modal de inscripción
  const modal = document.getElementById('inscripcionModal');
  const form = document.getElementById('formInscripcion') as HTMLFormElement | null;
  if (modal && form) {
    modal.addEventListener('shown.bs.modal', () => document.getElementById('insNombre')!.focus());
    modal.addEventListener('hidden.bs.modal', () => form.reset());
    form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      bootstrap.Modal.getInstance(modal).hide();
      new bootstrap.Toast(document.getElementById('toastInscripcion')).show();
    });
  }

  }
}
