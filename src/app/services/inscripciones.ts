import { Injectable } from '@angular/core';
import { Inscripcion } from '../models/inscripcion';

@Injectable({
  providedIn: 'root'
})

export class Inscripciones {

  private inscripciones: Inscripcion[] = [];

  obtenerInscripciones(): Inscripcion[] {
    return this.inscripciones;
  }

  agregarInscripcion(inscripcion: Inscripcion): void {
    this.inscripciones.push(inscripcion);
  }

  eliminarInscripcion(id: number): void {
    this.inscripciones = this.inscripciones.filter(
      inscripcion => inscripcion.id !== id
    );
  }

}