// Entregable N° 3
// Crea al menos 3 funciones siguiendo el algoritmo básico de todo programa (entradas de datos, procesamiento de datos y mostrar los resultado de salida de los mismos.)
// Uso de parámetros: Ingresar información para procesarla dentro de la funcion mediante el uso de parámetros y argumentos en todas las funciones.
// Uso de return: Al menos una funcion debe retornar un valor para utilizarse en el algoritmo.
// Función flecha: Al menos una funcion debe ser del tipo flecha, optimizando un proceso simple.
// Realizar llamadas(invocar) a las funciones que utilizaste en tu simulador
// Agrega los ciclos de iteración y condicionales necesarios, para que tu proyecto funcione correctamente.
// La interacción del simulador se hará íntegramente sobre la Consola y Alert, con los datos previamente solicitados mediante prompt.

// Simulador de Calificaciones de un estudiante
const umbralAprobacion = 6;
let nextLoad,
  sumaCalificaciones = 0,
  cantidadCalificaciones = 0,
  calificacion = 0,
  promedio = 0;

const obtenerPromedio = (suma, cantidad) => suma / cantidad;

function aprueba(promedio) {
  return promedio >= umbralAprobacion;
}

function sumarCalificacion(calificacion) {
  sumaCalificaciones += calificacion;
  cantidadCalificaciones++;
}

// Entrada de Datos
do {
  do {
    calificacion = Number(
      prompt("Ingrese la calificación del estudiante (0-10): "),
    );
    if (Number.isNaN(calificacion) || calificacion < 0 || calificacion > 10) {
      alert("Calificación inválida. Ingrese un valor entre 0 y 10.");
    }
  } while (Number.isNaN(calificacion) || calificacion < 0 || calificacion > 10);

  sumarCalificacion(calificacion);

  do {
    nextLoad = prompt(
      "¿Desea cargar otra calificación? (si/no): ",
    ).toLowerCase();
    if (nextLoad !== "si" && nextLoad !== "no") {
      alert("Respuesta inválida. Ingrese 'si' o 'no'.");
    }
  } while (nextLoad !== "si" && nextLoad !== "no");
} while (nextLoad !== "no");

// Procesamiento de Datos
promedio = obtenerPromedio(sumaCalificaciones, cantidadCalificaciones);
console.log("Promedio del estudiante: " + promedio.toFixed(2));
alert("Promedio del estudiante: " + promedio.toFixed(2));

// Salida de Datos
if (aprueba(promedio)) {
  console.log("El estudiante ha aprobado.");
  alert("El estudiante ha aprobado.");
} else {
  console.log("El estudiante ha reprobado.");
  alert("El estudiante ha reprobado.");
}
