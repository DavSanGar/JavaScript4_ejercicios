//Ejemplo de funcion sin return

function saludar() {
  console.log("Buenos días");
}

saludar();

function multiplicar() {
  console.log(5 * 4);
}

multiplicar();

//Ejemplo de funcion con return

function saludar1() {
  let saludo = "buon giorno";
  return saludo;
}

let s = saludar1();
console.log(s);

//Ejemplo de funcion con parámetros

function saludar2(nombre, apellidos) {
  let saludame = "Hola buenos días " + nombre + apellidos;
  return saludame;
}

let sal = saludar2("David ", "Sánchez G");
console.log(sal);

//Ejemplo de funcion con parámetros por defecto ES6

function saludarES6(nombre = "Desconocido", apellido = "Sin apellido") {
  console.log("Hola " + nombre + " " + apellido);
}

saludarES6();

//Ejemplo de funciónn con arguments

function saludarArguments() {
  console.log("hola " + arguments[0] + " " + arguments[1]);
}

saludarArguments("David", "Sánchez");
