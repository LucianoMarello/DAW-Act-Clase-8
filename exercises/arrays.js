console.log("3- Ejercicios de Arrays");

//Ejercicio a

const meses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

console.log("Ejercicio a - Resultado: " + meses[4] + " y " + meses[10]);

//Ejercicio b

const mesesOrdenados = [...meses].sort();
console.log("Ejercicio b - Resultado: " + mesesOrdenados);

//Ejercicio c

meses.unshift("Pretemporada");
meses.push("Postemporada");
console.log("Ejercicio c - Resultado: " + meses);

//Ejercicio d

meses.shift();
meses.pop();
console.log("Ejercicio d - Resultado: " + meses);

//Ejercicio e

meses.reverse();
console.log("Ejercicio e - Resultado: " + meses);
meses.reverse();

//Ejercicio f

const todosLosMeses = meses.join("-");
console.log("Ejercicio f - Resultado: " + todosLosMeses);

//Ejercicio g

const algunosMeses = meses.slice(4, 11);
console.log("Ejercicio g - Resultado: " + algunosMeses);
