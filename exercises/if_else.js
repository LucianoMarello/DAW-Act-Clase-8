console.log("4- Ejercicios de If-Else");

//Ejercicio a

const numero = Math.random();
if (numero >= 0.5) {
  alert("Greater than 0,5");
} else {
  alert("Lower than 0,5");
}

console.log("Ejercicio a - Numero Random:" + numero);

//Ejercicio b

const edad = Math.random() * 100;
if (edad < 2) {
  alert("Bebe");
} else if (edad <= 12) {
  alert("Niño");
} else if (edad <= 19) {
  alert("Adolescente");
} else if (edad <= 30) {
  alert("Joven");
} else if (edad <= 60) {
  alert("Adulto");
} else if (edad <= 75) {
  alert("Adulto mayor");
} else {
  alert("Anciano");
}

console.log("Ejercicio b - Edad Random:" + edad);
