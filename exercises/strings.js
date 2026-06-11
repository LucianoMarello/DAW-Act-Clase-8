console.log("2- Ejercicios de Strings");

//Ejercicio a

let textoA = "Github y Git no son lo mismo";
textoA = textoA.toUpperCase();
console.log("Ejercicio a - Resultado: " + textoA);

//Ejercicio b

const textoB = "JavaScript es clave";
const resultadoB = textoB.substring(0, 5);
console.log("Ejercicio b - Resultado: " + resultadoB);

//Ejercicio c

const textoC = "Aprender a programar es divertido";
const resultadoC = textoC.substring(textoC.length - 3);
console.log("Ejercicio c - Resultado: " + resultadoC);

//Ejercicio d

const textoD = "el Desarrollo Web es Apasionante";
const resultadoD =
  textoD.substring(0, 1).toUpperCase() + textoD.substring(1).toLowerCase();
console.log("Ejercicio d - Resultado: " + resultadoD);

//Ejercicio e

const textoE = "C# quedo en el olvido";
const resultadoE = textoE.indexOf(" ");
console.log("Ejercicio e - Posición del primer espacio: " + resultadoE);

//Ejercicio f

const textoF = "enzo copetti";
const lugarEspacio = textoF.indexOf(" ");
const resultadoF =
  textoF.substring(0, 1).toUpperCase() +
  textoF.substring(1, lugarEspacio).toLowerCase() +
  textoF.substring(lugarEspacio, lugarEspacio + 2).toUpperCase() +
  textoF.substring(lugarEspacio + 2).toLowerCase();
console.log("Ejercicio f - Resultado: " + resultadoF);
