console.log("6- Ejercicios de funciones");

function sumar(a, b) {
  a = validateNumber(a);
  b = validateNumber(b);
  if (isNaN(a) || isNaN(b)) {
    return NaN;
  } else {
    return a + b;
  }
}

function validateInterger(num) {
  return Number.isInteger(num);
}

function validateNumber(num) {
  if (isNaN(num)) {
    alert("Error, uno de los valores no es un número");
    return NaN;
  }
  if (!validateInterger(num)) {
    alert("Error, el valor no es entero: " + num);
    return Math.round(num);
  }
  return num;
}

console.log("Ej 1: 7 + 8 = " + sumar(7, 8));
console.log("Ej 2: 7.5 + 8.3 = " + sumar(7.5, 8.3));
console.log("Ej 3: '7' + '8' = " + sumar("7", "8"));
console.log("Ej 4: '7' + 8 = " + sumar("7", 8));
console.log("Ej 5: 7 + '8' = " + sumar(7, "8"));
console.log("Ej 6: 'siete' + 'ocho' = " + sumar("siete", "ocho"));
