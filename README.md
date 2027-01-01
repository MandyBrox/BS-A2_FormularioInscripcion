# Formulario de inscripción a cursos

## Descripción

Aplicación web desarrollada con Angular y Bootstrap para clase que permite realizar inscripciones a diferentes cursos de formación mediante un formulario con validaciones.

## Funcionalidades

- Formulario de inscripción con los datos personales del usuario.
- Selección del curso y de la modalidad (presencial u online).
- Validación de los campos obligatorios.
- Validación del formato del correo electrónico.
- Comprobación del DNI y su letra correspondiente.
- Validación del número de teléfono (9 dígitos).
- Comprobación de que la persona inscrita sea mayor de 16 años.
- Aceptación obligatoria de las condiciones.
- Mensajes de error que aparecen al interactuar con los campos.
- Botón de envío deshabilitado mientras el formulario no sea válido.
- Ventana modal con el resumen de la inscripción realizada.
- Mensaje de confirmación al completar el registro.
- Tabla con las inscripciones realizadas y posibilidad de eliminarlas.

## Tecnologías utilizadas

- **Angular:** framework utilizado para desarrollar la aplicación.
- **TypeScript:** lenguaje utilizado para la lógica de la aplicación.
- **Bootstrap 5:** framework CSS utilizado para el diseño y los componentes visuales.
- **HTML5:** estructura de la aplicación.
- **CSS3:** personalización de estilos y diseño responsive.

## Estructura del proyecto

```text
src/
├── app/
│   ├── components/
│   │   ├── formulario-inscripcion/
│   │   │   ├── formulario-inscripcion.ts
│   │   │   ├── formulario-inscripcion.html
│   │   │   └── formulario-inscripcion.css
│   │   │
│   │   └── lista-inscripciones/
│   │       ├── lista-inscripciones.ts
│   │       ├── lista-inscripciones.html
│   │       └── lista-inscripciones.css
│   │
│   ├── models/
│   │   └── inscripcion.ts
│   │
│   ├── services/
│   │   └── inscripciones.ts
│   │
│   ├── app.ts
│   ├── app.html
│   └── app.css
│
├── styles.css
└── index.html
```

## Validaciones y gestión de datos

El formulario se ha desarrollado utilizando **Reactive Forms** de Angular, mediante `FormGroup`, `FormControl` y `Validators`.

Además, se han creado validadores personalizados para comprobar que el DNI sea correcto y que la persona inscrita tenga más de 16 años.

Los mensajes de error se muestran únicamente cuando el usuario ha interactuado con el campo correspondiente. También se utilizan las clases `is-valid` e `is-invalid` de Bootstrap para indicar visualmente el estado de cada campo.

La información de las inscripciones se gestiona mediante un servicio de Angular que utiliza `signal` para mantener actualizado el listado cuando se añade o elimina una inscripción.

Los datos se mantienen en memoria durante la ejecución de la aplicación, por lo que no se conservan al recargar la página.

## Instalación y ejecución

Para ejecutar el proyecto en local, es necesario tener instalado Node.js y Angular CLI.

1. Clonar el repositorio:

```bash
git clone https://github.com/MandyBrox/BS-A2_FormularioInscripcion
```

2. Acceder a la carpeta del proyecto:

```bash
cd BS-A2_FormularioInscripcion
```

3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar el servidor de desarrollo:

```bash
ng serve
```

5. Abrir en el navegador:

```text
http://localhost:4200
```

## Diseño responsive

La aplicación está diseñada para adaptarse a diferentes tamaños de pantalla, permitiendo su uso desde dispositivos móviles, tablets y ordenadores.

Se ha utilizado Bootstrap como base para la distribución y adaptación de los elementos, junto con estilos CSS personalizados para mantener una apariencia visual coherente.

## Origen del código

La estructura inicial del proyecto se generó mediante Angular CLI.

Durante el desarrollo se ha utilizado ChatGPT como herramienta de apoyo para resolver dudas, comprender conceptos, revisar errores y orientar la implementación de algunas funcionalidades y estilos.

Los componentes, las validaciones, la gestión de datos y la personalización visual se han trabajado y adaptado durante el desarrollo del ejercicio.