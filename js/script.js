// DEBES TRABAJAR SIEMPRE SOBRE ESTE ARCHIVO

/* 
Te dejamos un pequeño ejemplo del funcionamiento del console.log para que puedas comprobar tu código en la consola del navegador.
Para ello debes utilizar la extensión Live Server de Visual Studio Code. Y desde el navegador entrar en las opciones para desarrolladores.
Recuerda que para abrir la consola debes presionar F12 o los tres puntos/rayas situados en la esquina superior derecha.
 */

let mensajePrueba = "Esto es un mensaje de prueba almacenado en una variable";
console.log("Podemos utilizar tanto texto como variables: " + mensajePrueba);



// EJERCICIO 1 - Conversion de euros a rupias mediante un condicional

let euros = 20; // Cambia el valor por la cantidad de euros que quieras
let rupias;

if (euros > 0) {
  rupias = euros * 88.45;
  console.log(euros + " euros " + rupias + " rupias");
} else {
  console.log("Introduce una cantidad válida de euros");
}



// EJERCICIO 2 - Cuadrado y cubo de los 10 primeros numeros naturales (1 al 10) con un bucle while

let numero = 1; 

while (numero <= 10) {
  let cuadrado = numero ** 2; // número al cuadrado
  let cubo = numero ** 3;     // número al cubo
  console.log("Número: " + numero + ", Cuadrado: " + cuadrado + ", Cubo: " + cubo);
  numero++;
}



// EJERCICIO 3 - Tabla de multiplicar de los números 5, 6 y 7 mediante un solo bucle for anidado

for (let numero = 5; numero <= 7; numero++) {
  for (let i = 1; i <= 10; i++) {
    console.log(numero + " x " + i + " = " + (numero * i));
  }
}

  

// EJERCICIO 4 - Comprobación de la edad de un usuario con un condicional anidado o un condicional multiple

let edad = 36; // Cambia este valor por la edad del usuario

if (edad < 18) {
  console.log("No puedes solicitar el carnet joven, eres menor de edad");
} else {
  if (edad <= 35) {
    console.log("Perfecto, cumples con los requisitos de edad");
  } else {
    if (edad > 35){console.log("Lo sentimos, has superado la edad para solicitar el carnet joven");
    }
  }
}