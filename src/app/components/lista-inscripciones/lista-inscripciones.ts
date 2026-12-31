import { Component, inject } from '@angular/core';
import { Inscripciones } from '../../services/inscripciones';

@Component({
  selector: 'app-lista-inscripciones',
  imports: [],
  templateUrl: './lista-inscripciones.html',
  styleUrl: './lista-inscripciones.css',
})
export class ListaInscripciones {

  private servicioInscripciones = inject(Inscripciones);

  obtenerInscripciones() {
    return this.servicioInscripciones.obtenerInscripciones();
  }

  eliminarInscripcion(id: number): void {
    this.servicioInscripciones.eliminarInscripcion(id);
  }

}
