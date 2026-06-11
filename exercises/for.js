console.log("5- Ejercicio For");

//Ejercicio a

let palabras = ["hola", "mundo", "javaScript", "es", "genial"];
console.log("Ejercicio a: ");
for (let i = 0; i < palabras.length; i++) {
  console.log(palabras[i]);
}

//Ejercicio b

console.log("Ejercicio b: ");
for (let i = 0; i < palabras.length; i++) {
  palabras[i] =
    palabras[i].substring(0, 1).toUpperCase() + palabras[i].substring(1);
  console.log(palabras[i]);
}

//Ejercicio c

let sentence = "";

for (let i = 0; i < palabras.length; i++) {
  sentence += palabras[i] + " ";
}
console.log("Ejercicio c: " + sentence);

//Ejercicio d

let arrayNuevo = [];

for (let i = 0; i < 10; i++) {
  arrayNuevo.push(i);
}

console.log("Ejercicio d: " + arrayNuevo);
