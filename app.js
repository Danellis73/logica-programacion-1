//  Pedimos los 3 números al usuario ───────────────────
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

// Guardamos los números en un array 
let numeros = [num1, num2, num3];

//  Ordenamos de menor a mayor 
// .sort() con (a - b) ordena de menor a mayor
let ordenAscendente = [...numeros].sort((a, b) => a - b);

// Para ordenar de mayor a menor, invertimos el array con .reverse()
let ordenDescendente = [...ordenAscendente].reverse();

// Identificamos cada número 
let menor  = ordenAscendente[0]; // el primero es el más pequeño
let centro = ordenAscendente[1]; // el del medio
let mayor  = ordenAscendente[2]; // el último es el más grande

// Verificamos si los números son iguales
if (num1 === num2 && num2 === num3) {

  // Si los 3 son iguales, mostramos un mensaje
  console.log("Los números son iguales.");

} else {

  // Si no son iguales, mostramos cuál es cada uno
  console.log("Número mayor:", mayor);
  console.log("Número del centro:", centro);
  console.log("Número menor:", menor);

  //  Imprimimos los números ordenados 
  console.log("De mayor a menor:", ordenDescendente.join(", "));
  console.log("De menor a mayor:", ordenAscendente.join(", "));

}