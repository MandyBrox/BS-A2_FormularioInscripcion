import { Component } from '@angular/core';
import { FormularioInscripcion } from './components/formulario-inscripcion/formulario-inscripcion';
import { ListaInscripciones } from './components/lista-inscripciones/lista-inscripciones';

@Component({
  selector: 'app-root',
  imports: [FormularioInscripcion, ListaInscripciones],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

}