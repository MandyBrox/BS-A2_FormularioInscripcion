import { Injectable, signal } from '@angular/core';
import { Inscripcion } from '../models/inscripcion';

@Injectable({
  providedIn: 'root'
})
export class Inscripciones {

  private inscripciones = signal<Inscripcion[]>([]);

  obtenerInscripciones(): Inscripcion[] {
    return this.inscripciones();
  }

  agregarInscripcion(inscripcion: Inscripcion): void {
    this.inscripciones.update(lista => [...lista, inscripcion]);
  }

  eliminarInscripcion(id: number): void {
    this.inscripciones.update(lista =>
      lista.filter(inscripcion => inscripcion.id !== id)
    );
  }

}