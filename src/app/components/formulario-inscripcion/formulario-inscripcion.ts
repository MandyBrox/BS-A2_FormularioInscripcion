import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

function validarDni(control: any) {
  const dni = control.value?.toUpperCase();

  if (!dni) {
    return null;
  }

  const formato = /^[0-9]{8}[A-Z]$/;

  if (!formato.test(dni)) {
    return { dniInvalido: true };
  }

  const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const numero = parseInt(dni.substring(0, 8), 10);
  const letraCorrecta = letras[numero % 23];

  if (dni[8] !== letraCorrecta) {
    return { dniInvalido: true };
  }

  return null;
}

function validarEdad(control: any) {
  if (!control.value) {
    return null;
  }

  const fechaNacimiento = new Date(control.value);
  const hoy = new Date();

  let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();

  const mes = hoy.getMonth() - fechaNacimiento.getMonth();

  if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
    edad--;
  }

  return edad > 16 ? null : { edadInvalida: true };
}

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
    dni: ['', [Validators.required, validarDni]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
    fechaNacimiento: ['', [Validators.required, validarEdad]],
    curso: ['', Validators.required],
    modalidad: ['', Validators.required],
    condiciones: [false, Validators.requiredTrue]
  });

}
