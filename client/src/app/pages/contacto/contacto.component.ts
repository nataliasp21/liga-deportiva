import { Component, AfterViewInit } from '@angular/core';
declare const bootstrap: any;

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})

export class ContactoComponent implements AfterViewInit{
  ngAfterViewInit(): void {
  const form = document.getElementById('formContacto') as HTMLFormElement | null;
  if (form) {
    form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      new bootstrap.Toast(document.getElementById('toastContacto')).show();
      form.reset();
    });
  }
}
}
