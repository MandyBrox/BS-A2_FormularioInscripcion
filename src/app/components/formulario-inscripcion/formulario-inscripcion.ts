import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario-inscripcion',
  styleUrl: './formulario-inscripcion.css',
  templateUrl: './formulario-inscripcion.html',
})
export class FormularioInscripcion {
  private fb = inject(FormBuilder);

  formulario = this.fb.group({
    nombre: ['', Validators.required],
    apellidos: ['', Validators.required],
    dni: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', Validators.required],
    fechaNacimiento: ['', Validators.required],
    curso: ['', Validators.required],
    modalidad: ['', Validators.required],
    condiciones: [false, Validators.requiredTrue]
  });

}
