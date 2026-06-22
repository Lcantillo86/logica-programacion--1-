//Crear objeto de informacion manualmente
// ESTE ES UN OBJETO

let televisor = {
    marca: "kalley", 
    color: "gris",
    tipoPantalla: "plasma",
    canal: 1,
    cambiarCanal: function(){
        this.canal = this.canal + 1
        return this.canal
    }
}

      //PORQUE EL CONSOLE.LOG VA POR FUERA DEL OBJETO?
    console.log(televisor.cambiarCanal());

    let celular = {
        marca: "samsung",
        sistemaOperativo: "android",
        almacenamiento: "16 gb",
        llamar: function(){
            console.log("llamando");
        }
    }

    console.log(celular.marca);
   celular.llamar();


//Crear un objeto usando un molde (funcion constructora)
//MOLDE DE FUNCION CONSTRUCTORA

function Celular(pr1,pr2,pr3){
    this.marca = pr1;
    this.sistemaOperativo = pr2;
    this.almacenamiento = pr3; 
    this.llamar = function(){
        console.log("llamando");

    }
}

let celular1 = new Celular("motorola","ios","32gb");
console.log(celular1);
celular1.llamar();{

}


//tarea: crear los siguientes objetos: carro, moto, computador, perro. Cada objeto debe tener minimo 3 propiedades y 2 metodos y deben ser creados por medio de un molde 

let carro ={
  marca:"jeep",
  modelo: "2026",
  color: "rojo",
  encender: function(){
console.log("encendido");
  }
  
}

let carro = (p1 ,pr2 , pr3 ,){
  this.marca = pr1;
  this.modelo = pr2;
  this.color = pr3;
  this.encender =function(){
    console.log("encendido");
  }
}

let carro1 = new carro(audi , 2018 , azul );
console.log(carro1);
carro1.encender();{

}
// metodos = accion (verbo) que equivale a una funcion dentro de un  objeto
class Empleado{
  
  //Propiedades de la clase 
  constructor(nombre, cargo, salario){
    this.nombre = nombre;
    this.cargo = cargo;
    this.salario = salario;
    this.activo = true; 
  }
  //Metodos de la clase
// metodos = accion (verbo) que equivale a una funcion dentro de un  objeto
  presentarse() {
      return `Hola, me llamo ${this.nombre} y soy ${this.cargo}`;
  }

  calcularSalarioAnual() {
    return this.salario * 12;
    }

  desactiva(){
    this.activo = false;
    return `${this.nombre} ha sido desactivado.`;
  }

}


// instanciar creacion de objetos segun su clase  (molde) -categoria
/* metodos: acciones, en instacias creas un objeto hijo o producto que necesito */

 /* EJERCICIO DE PROPIEDADES Y METODOS PARA ESTUDIAR*/

function Libro(titulo, autor) {
     this.titulo = titulo;
     this.autor = autor;
     this.prestado = false;
 
     this.prestar = function() {
         if (this.prestado === false) {
             this.prestado = true;
             console.log(`El libro "${this.titulo}" ha sido prestado.`);
         } else {
             console.log(`Error: el libro "${this.titulo}" no esta disponible.`);
         }
     };
}
 
let libroUno = new Libro("hush hush", "Becca Fitzpatrick");
 
console.log(libroUno);
 
 libroUno.prestar();
 libroUno.prestar();
 
 
    //Ejercicio 2
 
 function ListaCompras() {
     this.productos = [];
 
    this.agregar = function(producto) {
         this.productos.push(producto);
         console.log(`Producto agregado: ${producto}`);
     };
 
    this.mostrar = function() {
         console.log("Lista de compras:");
 
        for (let i = 0; i < this.productos.length; i++) {
             console.log(`${i + 1}. ${this.productos[i]}`);
         }
     };
 }
 
 let miLista = new ListaCompras();
 
 miLista.agregar("Manzanas");
 miLista.agregar("Pan");
 miLista.agregar("Leche");
 
 miLista.mostrar();
 
// Ejercicio 3
 
 function Reproductor() {
     this.estado = "detenido";
 
    this.play = function() {
         if (this.estado === "detenido" || this.estado === "pausado") {
             this.estado = "reproduciendo";
            console.log("Reproduciendo música...");
        } else {
             console.log("Ya se está reproduciendo música.");
         }
     };
 
    this.pausar = function() {
        if (this.estado === "reproduciendo") {
            this.estado = "pausado";
            console.log("Música pausada.");
        } else {
            console.log("No hay música reproduciéndose.");
        }
    };
 
    this.detener = function() {
        this.estado = "detenido";
        console.log("Música detenida.");
         };
 }
 
 
 let miReproductor = new Reproductor();
 
 miReproductor.play();    
 miReproductor.play();    
 miReproductor.pausar();  
 miReproductor.pausar();  
 miReproductor.detener();
 
 
// ejercicio 4
 
function Carrito() {
    this.productos = [];
    this.total = 0;
 
    this.agregarProducto = function(nombre, precio) {
        let producto = {
            nombre: nombre,
            precio: precio
        };
 
        this.productos.push(producto);
        this.total = this.total + precio;
 
        console.log(`Producto agregado: ${nombre} - $${precio}`);
    };
 
    this.calcularDescuento = function() {
        let descuento = 0;
        let totalConDescuento = this.total;
 
        if (this.total > 100) {
            descuento = this.total * 0.15;
            totalConDescuento = this.total - descuento;
 
            console.log("Se aplicó un descuento del 15%.");
            console.log("Total original: $" + this.total);
            console.log("Descuento: $" + descuento);
            console.log("Total a pagar: $" + totalConDescuento);
 
        } else if (this.total > 50 && this.total <= 100) {
            descuento = this.total * 0.15;
            totalConDescuento = this.total - descuento;
 
            console.log("Se aplicó un descuento del 15%.");
            console.log("Total original: $" + this.total);
            console.log("Descuento: $" + descuento);
            console.log("Total a pagar: $" + totalConDescuento);
 
        } else {
            console.log("No aplica descuento.");
            console.log("Total a pagar: $" + this.total);
        }
    };
 
    this.mostrarProductos = function() {
        console.log("Productos en el carrito:");
 
        for (let i = 0; i < this.productos.length; i++) {
            console.log(`${i + 1}. ${this.productos[i].nombre} - $${this.productos[i].precio}`);
        }
    };
}
 
let miCarrito = new Carrito();
 
miCarrito.agregarProducto("vestido", 70);
miCarrito.agregarProducto("Tacones", 90);
miCarrito.agregarProducto("Gafas", 30);
 
miCarrito.mostrarProductos();
miCarrito.calcularDescuento();

// EJERCICIO Y FORMULA PARA HACER ARRAY

//Ejercicio de Arrays
const prompt = require("prompt-sync")();

 // EJERCICIO 1: CALCULADORA DE PROPINAS
 function calcularPropina(total, porcentaje) {
    let propina = total * porcentaje / 100;
     let totalPagar = total + propina;
     return totalPagar;
}
 let totalCuenta = Number(prompt("total: "));
 let porcentajePropina = Number(prompt("porcentaje propina: "));let totalConPropina = calcularPropina(totalCuenta, porcentajePropina);
 console.log("Total a pagar con propina:", totalConPropina);

 // EJERCICIO 2: VALIDAR CONTRASEÑA
function validarContraseña(contraseña) {
    let tieneLongitud = contraseña.length >= 8;
    let tieneNumero = false;
    let tieneMayuscula = false;
    for (let letra of contraseña) {
        if (!isNaN(letra) && letra !== " ") {
            tieneNumero = true;
        }
        if (letra === letra.toUpperCase() && letra !== letra.toLowerCase()) {
            tieneMayuscula = true;
        }
    }
     return tieneLongitud && tieneNumero && tieneMayuscula;
 } let contraseñaUsuario = prompt("Ingrese contraseña: ");
if (validarContraseña(contraseñaUsuario)) {
    console.log("La contraseña es válida.");
 } else {
    console.log("La contraseña no es válida.");
 }

// // EJERCICIO 3: BUSCAR PRODUCTO EN INVENTARIO
const inventario = [
    { nombre: "blusa", precio: 30 },
    { nombre: "tenis", precio: 50 },
    { nombre: "falda", precio: 45 },
     { nombre: "balaca", precio: 15 }
 ];
 function buscarProducto(nombre, inventario) {
    for (let producto of inventario) {
        if (producto.nombre.toLowerCase() === nombre.toLowerCase()) {
            return producto;
        }
    }
    return null;
 }
 let productoBuscado = prompt("Ingrese producto que desea buscar: ");
 let productoEncontrado = buscarProducto(productoBuscado, inventario);
 if (productoEncontrado !== null) {
    console.log("Producto encontrado:");
    console.log(productoEncontrado);
 } else {
     console.log("Producto no encontrado.");
 }

// // EJERCICIO 4: CALCULAR PROMEDIO DE NOTAS
 function calcularPromedio(notas) {
    let suma = 0;
    for (let nota of notas) {
        suma = suma + nota;
    }
    let promedio = suma / notas.length;
     return promedio.toFixed(2);
 }
 let notasTexto = prompt("Ingrese las notas separadas por comas. Ejemplo: 4.5,3.8,5.0: ");
 let notas = notasTexto.split(",").map(Number);
 let promedioNotas = calcularPromedio(notas);
console.log("El promedio de notas es:", promedioNotas);

// // EJERCICIO 5: FILTRAR USUARIOS POR EDAD
 const usuarios = [
     { nombre: "marta", edad: 20 },
     { nombre: "fabian", edad: 18 },
     { nombre: "jonathan", edad: 30 },
     { nombre: "luis", edad: 14 },
     { nombre: "Lucia", edad: 20 }
];
 function filtrarUsuarios(usuarios, edadMinima) {
     let usuariosFiltrados = [];
    for (let usuario of usuarios) {
        if (usuario.edad >= edadMinima) {
            usuariosFiltrados.push(usuario);
        }
    }
    return usuariosFiltrados;
}
let edadMinima = Number(prompt("Ingrese la edad mínima: "));
let resultadoUsuarios = filtrarUsuarios(usuarios, edadMinima);
 console.log("Usuarios que cumplen con la edad mínima:");
 console.log(resultadoUsuarios);

// EJERCICIO 6: CONTADOR DE PALABRAS
 function contarPalabras(texto) {
     let palabras = texto.trim().split(" ");
     if (texto.trim() === "") {
         return 0;
   }
    return palabras.length;
 }
let textoUsuario = prompt("Ingrese un texto: ");
let cantidadPalabras = contarPalabras(textoUsuario);
console.log("Cantidad de palabras:", cantidadPalabras);

// // EJERCICIO 7: SIMULADOR DE CAJERO AUTOMÁTICO
 function retirarDinero(saldo, monto) {
     if (monto > saldo) {
         return "Fondos insuficientes";
    } else {
        let nuevoSaldo = saldo - monto;
    }
 }
 let saldoActual = Number(prompt("Ingrese su saldo actual: "));
let montoRetirar = Number(prompt("Ingrese el monto a retirar: "));
 let resultadoRetiro = retirarDinero(saldoActual, montoRetirar);
 if (resultadoRetiro === "Fondos insuficientes") {
} 

else {
    console.log("Retiro exitoso. Su nuevo saldo es:", resultadoRetiro);
 }

// EJERCICIO 8: CAMBIO DE MONEDA
function convertirMoneda(monto, monedaDestino) {
    const valorUSD = 3900;
    const valorEUR = 4200;
    if (monedaDestino.toUpperCase() === "USD") {
        return monto / valorUSD;
    } else if (monedaDestino.toUpperCase() === "EUR") {
        return monto / valorEUR;
    } else {
        return null;
    }
}
let montoCOP = Number(prompt("Ingrese el monto en pesos colombianos COP: "));
let monedaDestino = prompt("Ingrese la moneda destino USD o EUR: ");
let resultadoConversion = convertirMoneda(montoCOP, monedaDestino);
if (resultadoConversion !== null) {
    console.log("Resultado de la conversión:", resultadoConversion.toFixed(2), monedaDestino.toUpperCase());
} else {
    console.log("Moneda no válida. Debe escribir USD o EUR.");
}


// TALLER Y FORMULAS DE HERENCIAS

 class Empleado{
  
  //Propiedades de la clase 
    constructor(nombre, cargo, salario){
    this.nombre = nombre;
    this.cargo = cargo;
    this.salario = salario;
    this.activo = true; 
   presentarse(); {
    return `Hola, me llamo ${this.nombre} y soy ${this.cargo}`;
  }

 //metodos = accion (verbo) que equivale a una funcion dentro de un  objeto
  }

  calcularSalarioAnual() {
  return this.salario *12;
 }
  desactiva() {
 this.activo = false; 
 return "empleado inactivo: " + this.nombre;
 mostrarInformacion(); {
   return`nombre ${this.nombre} cargo ${this.cargo} salario Anual ${this.calcularSalarioAnual() } estado ${this.activo}` ;
  }
}
  }
 
 // return "nombre " +  this.nombre + " cargo " +  this.cargo + " salario anual " + this.calcularSalarioAnual() + " estado  " +  this.activo; 

  
 //check point1

let empleado1 = new Empleado("Lucia", "Desarrolladora senior", 2500000);
  console.log(empleado1.presentarse());
  console.log(empleado1.calcularSalarioAnual());
  console.log(empleado1.mostrarInformacion());

  let empleado2 = new Empleado(" marta ", " frontend ", 60000 );
  console.log(empleado2.presentarse());
  console.log(empleado2.calcularSalarioAnual());
  console.log(empleado2.mostrarInformacion());

  let empleado3 = new Empleado( " lucia ", " desarrollador ", 70000);
  console.log(empleado3.presentarse());
  console.log(empleado3.calcularSalarioAnual());
  console.log(empleado3.mostrarInformacion());
  desactiva(); {
  console.log(desactiva.empleado3());{
 this.activo = false; 
 return "empleado inactivo: " + this.nombre;
  }
 }
  //herencia

 class Lider extends empleado{
 equipo;
 constructor(nombre, cargo, salario) { 
  super(nombre, " Lider de equipo ");
  this.equipo = this.equipo;
 }

  get equipo() {
        return this.equipo;
 }
 presentarEquipo(){
   return `En el equipo de ${this.nombre} estan ${this.equipo.join(", ")}.`;
  }
 }
 agregarMiembro(nombre);{
  this.equipo.push(nombre);
  return  `${nombre} se unio al equipo de ${this.#equipo.join(", ")}`;

  
}
info();{
  return` 
  nombre: ${this.nombre}
  cargo: ${this.cargo}
  salario: ${this.salario}
  numero de personas del equipo: ${this.equipo.length}
  estado: ${this.activo ? "activo" : "inactivo"}
  numero de personas del equipo: ${this.equipo.lenhgt}
  `;

}
  // empleados

 let empleado4 = new Empleado("javier", "Desarrollador", 50000);
 console.log(empleado4.presentarse());
 console.log(empleado4.calcularSalarioAnual)
 console.log(empleado4.mostrarInformacion());


 let empleado5 = new Empleado(" tatiana ", "backend", 40000);
 console.log(empleado5.presentarse());
 console.log(empleado5.calcularSalarioAnual());
 console.log(empleado5.mostrarInformacion());


 let empleado6 = new Empleado(" daniela ", "desarrolladora jr", 50000);
 console.log(empleado6.presentarse());
 console.log(empleado6.calcularSalarioAnual());
 console.log(empleado6.mostrarInformacion);
 console.log(empleado6.mostrarInformacion());
 console.log(desactiva.empleado6());{
 this.activo = false; 
 return "empleado inactivo: " + this.nombre;
 }
 
 let empleado7 = new Empleado(" ivan ", "analista", 60000);
 console.log(empleado7.presentarse());
 console.log(empleado7.calcularSalarioAnual);
 console.log(empleado7.mostrarInformacion);

 //Lideres

 let LiderEquipo1 = new Lider("Maria", 70000);
 console.log(LiderEquipo1);
 console.log(LiderEquipo1.agregarMiembro(empleado1)());
 console.log(LiderEquipo1.agregarMiembro(empleado3)());
 console.log(LiderEquipo1.agregarMiembro(empleado5)());
 console.log(LiderEquipo1.agregarMiembro(empleado7)());
 console.log(LiderEquipo1.mostrarEquipo());



 let liderEquipo2 = new Lider("Lucia ", 70000);
 console.log(liderEquipo2);
 console.log(liderEquipo2.agregarMiembro(empleado2));
 console.log(liderEquipo2.agregarMiembro(empleado4));
 console.log(liderEquipo2.agregarMiembro(empleado6));
 console.log(liderEquipo2.mostrarEquipo());


let empleados = [ empleado1, empleado2, empleado3 , empleado4 , empleado5 , empleado6 , empleado7 , liderEquipo1 , liderEquipo2];

 let costoMensual = 0;

 const costoMensual = equipo.suma((total, empleado) => total + empleado.salario, 0);
const costoAnual = costoMensual * 12;


 //.map() extrae solo el nombre de cada objeto y crea una lista de textos
  // .join() une esos textos en un solo mensaje separando cada elemento con una coma
         
 // check point  1
 
//  FORMULAS APIS

// Dog API
document.getElementById("getDog").addEventListener("click", () => {
  fetch('https://dog.ceo/api/breeds/image/random')
    .then(res => res.json())
    .then(data => {
      document.getElementById("dogImage").src = data.message;
    });
});

// Cat API
document.getElementById("getCat").addEventListener("click", () => {
  fetch('https://api.thecatapi.com/v1/images/search')
    .then(res => res.json())
    .then(data => {
      document.getElementById("catImage").src = data[0].url;
    });
});



/* COMANDOS DE GITHUB
COMANDOS DE GIT

git init: crea un nuevo repositorio
git config --global user.name/email: configura tu identidad
git status: verifica el estado del repositorio
git add .  agrega archivos al área de preparación
git commit -m "mensaje": guarda los cambios
git remote add origin URL: conecta repositorio local con remoto
git push -u origin master: sube los cambios a GitHub
git log: ve el historial de confirmaciones"

git clone: crea una copia local de un repositorio remoto
git branch: crea, lista o elimina ramas
git checkout: cambia entre ramas
git merge: fusiona una rama con la rama actual

Ejercicios de git en visual 

git init: crea un nuevo repositorio
git config --global user.name/email: configura tu identidad
git status: verifica el estado del repositorio
git add: agrega archivos al área de preparación
git commit -m "mensaje": guarda los cambios
git remote add origin URL: conecta repositorio local con remoto
git push -u origin master: sube los cambios a GitHub
git log: ve el historial de confirmaciones"


git clone: crea una copia local de un repositorio remoto
git branch: crea, lista o elimina ramas
git checkout: cambia entre ramas
git merge: fusiona una rama con la rama actual*/

/*
Para exportar una funcion debes definir la palabra reservada export 
antes de la palabra reservada funcion como se muestra en las siguientes funciones
*/

export function sumar(a,b){
    return a + b;
}

export function restar(a,b){
    return a-b;
}

export const usuario = {
    nombre: "Manuela",
    apellido: "Rincon",
    email: "manu@gmail.com"
}


/*
¿Qué cosas se deberían exportar y cuáles no?

    Si deberias exportar: 

    1. Funciones que serán reutilizadas
    2. Constantes que se usan en varios lugares
    3. Configuraciones globales

    No deberias exportar: 
    1. Variables internas que solo usa el módulo
    2. Funciones auxiliares internas
    3. Variables que cambian constantemente
    4. Datos sensibles o temporales


¿Cómo decidir si algo debe exportarse?
    Hazte estas 3 preguntas:

Pregunta	                                            Si la respuesta es SÍ       Si la respuesta es NO
¿Otro archivo necesita usar esto directamente?	         Exporta	                No exportes
¿Esto es una configuración o constante compartida?	     Exporta	                No exportes
¿Esto es un detalle interno de cómo funciona mi módulo?	 No exportes	            No exportes  
*/



// GUÍA DE CONTROL DE FLUJO 
// ============================================
// TEMAS: Comparaciones, If, While

// INSTRUCCIÓN: Ejecuta cada sección por separado
// ============================================


//
// 1. COMPARACIONES (El corazon de las decisiones)
// 

// Una comparación siempre devuelve true (verdadero) o false (falso)
console.log("=== COMPARACIONES BÁSICAS ===");

console.log("5 > 3:", 5 > 3); // true (5 es mayor que 3)
console.log("5 < 3:", 5 < 3); // false (5 no es menor que 3)
console.log("5 >= 5:", 5 >= 5); // true (5 es mayor o igual que 5)
console.log("5 <= 3:", 5 <= 3); // false (5 no es menor o igual que 3)
console.log("5 === 5:", 5 === 5); // true (valor y tipo son iguales)
console.log("5 === '5':", 5 === '5'); // false (número vs texto)
console.log("5 !== '5':", 5 !== '5'); // true (son diferentes en tipo)
console.log("");


// El operador módulo (%) devuelve el RESTO de una división
console.log("OPERADOR MÓDULO (%)");
console.log("10 % 3 =", 10 % 3);   // 1 (10 dividido 3 da 3, sobran 1)
console.log("15 % 5 =", 15 % 5);   // 0 (15 dividido 5 da 3 exacto, sobra 0)
console.log("7 % 4 =", 7 % 4);     // 3 (7 dividido 4 da 1, sobran 3)
console.log("");




// El modulo es útil para saber si un número es DIVISIBLE por otro
let numero = 9;
let esDivisiblePor3 = (numero % 3 === 0);
console.log(`¿${numero} es divisible por 3?`, esDivisiblePor3);  // true

numero = 10;
let esDivisiblePor5 = (numero % 5 === 0);
console.log(`¿${numero} es divisible por 5?`, esDivisiblePor5);  // true
console.log("");


// 2. IF / ELSE (Ramificación - Tomar decisiones)

// EJEMPLO FÁCIL - La discoteca
console.log(" IF - DECISIÓN SIMPLE ");
let edad = 18;

if (edad >= 18) {
    console.log("Puedes entrar a la discoteca");
} else {
    console.log("Lo siento, eres menor de edad");
}
console.log("");

// EJEMPLO MEDIO: Multiples condiciones con else if
console.log(" IF - MÚLTIPLES CONDICIONES");
let nota = 85;

if (nota >= 90) {
    console.log("Calificación: Excelente (A)");
} else if (nota >= 80) {
    console.log("Calificación: Muy bien (B)");
} else if (nota >= 70) {
    console.log("Calificación: Bien (C)");
} else if (nota >= 60) {
    console.log("Calificación: Suficiente (D)");
} else {
    console.log("Calificación: Necesitas mejorar (F)");
}
console.log("");

// EJEMPLO AVANZADO: Anidar if (if dentro de if)
console.log("IF ANIDADOS");

//Aprobación de préstamo bancario


let historialCrediticio = "bueno";   // "bueno", "regular", "malo"
let ingresosMensuales = 2500000;     // pesos
let montoSolicitado = 10000000;      // pesos

console.log(`Historial: ${historialCrediticio}, Ingresos: $${ingresosMensuales}, Préstamo: $${montoSolicitado}`);

// 1. if ¿Tiene buen historial?
if (historialCrediticio === "bueno") {
    console.log("Historial crediticio aprobado");
    
    // 2. if - ¿Sus ingresos son suficientes?

    let capacidadPago = ingresosMensuales * 0.3;  // Máximo 30% de ingresos para cuota
    let cuotaMensual = montoSolicitado * 0.05;  // Suponiendo 5% de cuota mensual
    
    console.log(`Capacidad de pago maxima: $${capacidadPago}`);
    console.log(`Cuota mensual estimada: $${cuotaMensual}`);
    
    if (cuotaMensual <= capacidadPago) {
        console.log("¡PRESTAMO APROBADO! Puedes pagar la cuota mensual.");
        
        // 3. if (anidado dentro del segundo): ¿Monto alto?
        if (montoSolicitado >= 20000000) {
            console.log("Por ser un préstamo alto, te regalamos una tarjeta de crédito adicional.");
        } else {
            console.log("Se generará el contrato en 24 horas.");
        }
        
    } else {
        console.log("PRESTAMO RECHAZADO - La cuota excede tu capacidad de pago.");
    }
    
} else if (historialCrediticio === "regular") {
    console.log("Historial regular. Necesitas un codeudor para el préstamo.");
} else {
    console.log("PRÉSTAMO RECHAZADO: Historial crediticio malo.");
}

// Prueba cambiando: historialCrediticio = "bueno", ingresosMensuales = 1200000
// Prueba cambiando: historialCrediticio = "regular"
//Intenten cambiar los datos 


// 3. WHILE (Bucle - Repetir mientras se cumpla una condicion)
// Contador del 1 al 5

console.log(" WHILE - CONTADOR BASICO");
let contador = 1;

while (contador <= 5) {
    console.log(`Vuelta numero ${contador}`);
    contador = contador + 1;  // ¡OJO, Si esta linea falta, es bucle infinito y para terminar el programa deben terminar la terminal
}
console.log("El bucle termino porque contador llego a 6");
console.log("");

// EJEMPLO MEDIO - Cuenta regresiva
console.log(" WHILE - CUENTA REGRESIVA ");
let cuenta = 10;

while (cuenta > 0) {
    console.log(`Lanzamiento en ${cuenta}...`);
    cuenta = cuenta - 1;
}
console.log("¡DESPEGUE!");
console.log("");

/*
PREGUNTAS SOBRE COMPARACIONES:

¿Qué devuelve 10 > 5? → true

¿Qué devuelve 10 % 3? → 1

¿Cómo se pregunta si un número es divisible por 4? → numero % 4 === 0

¿Cuál es la diferencia entre = y ===? → = asigna, === compara

PREGUNTAS SOBRE IF:

¿Qué pasa si no pongo else? 
El programa sigue sin hacer nada si la condición es false

¿Para qué sirve else if? 
Para evaluar múltiples condiciones en orden*/


/*

Una variable es una ubicación de almacenamiento con nombre para datos.
 En JavaScript, las variables se pueden declarar usando let, const o var.
Los datos pueden almacenarse en distintos tipos, como strings o numbers; a estos se les llama primitivos.
 Los primitivos más comunes en JavaScript incluyen: string, number, boolean, null, undefined, symbol y bigint.
*/

let nombre = "Pepe";

console.log(nombre);

let edad = 20;

console.log(edad);



// Operadores aritmeticos  

let suma = 10 + 5;          
let resta = 10 - 5;         
let multiplicacion = 10 * 5; 
let division = 10 / 5;      
let residuo = 10 % 3;       // 1 - Módulo (residuo de la división)
let potencia = 2 ** 3;      // 8 - Potencia (2 elevado a 3)

console.log("el resultado de la division es: " + division);

//Ejemplo 1 

let precioPan  = 500;
let precioLeche = 4000;

let totalCompra = precioPan + precioLeche;

console.log("El total de la compra es: ", totalCompra);

//La cuenta del restaurante con propina

console.log();
console.log("La cuenta del restaurante con propina");
console.log();
let costoComida = 45000;              
let porcentajePropina = 10;    

let valorPropina = (costoComida * porcentajePropina) / 100;  
let totalConPropina = costoComida + valorPropina;               

console.log("Costo de la comida: $" + costoComida);    // Muestro costo
console.log("Propina (10%): $" + valorPropina);        // Muestro propina
console.log("Total a pagar: $" + totalConPropina);     // Muestro total



/*

1. Tipos de Datos Primitivos
Number: Valores numéricos enteros y decimales (ej. 42 o 3.14).
BigInt: Enteros de longitud arbitraria, ideales para operaciones matemáticas gigantescas (ej. 12345678901234567890n).
Boolean: Representa estados lógicos: true (verdadero) o false (falso).
Undefined: Una variable declarada a la que aún no se le ha asignado un valor.
Null: Ausencia intencional de cualquier valor.
Symbol: Un valor único e inmutable utilizado frecuentemente como identificador de propiedades de objetos.


String: Cadenas de texto. Van entre comillas simples o dobles (ej. 'Hola').Pueden ser comillas simples 'Hola', comillas dobles "Hola", o comillas invertidas `Hola` (backticks). Las primeras dos son iguales. Los backticks permiten poner variables dentro sin tener que cortar el texto, usando ${variable}. Esto se llama interpolación.
*/

let nombreEstudiante = "Juanito";
let apellidoEstudiante = "Bueno";
let ciudad = "Medellin";

console.log();
let mensajeBackTicks = `Bienvenido ${nombreEstudiante} ${apellidoEstudiante} desde ${ciudad} usando interpolación con backticks`;
console.log(mensajeBackTicks);
console.log();
let mensajeConcatenado ='Bienvenido ' + nombreEstudiante + ' '+ apellidoEstudiante + ' desde ' + ciudad + 'usando concatenacion';
console.log(mensajeConcatenado);


// Generador de Correo electronico 

console.log();
console.log("Generador de Correo electronico");
console.log();
let primerNombre = "Ana";               
let primerApellido = "Pérez";           
let dominio = "empresa.com";            


let primeraLetra = primerNombre[0];     // Tomo el primer carácter (índice 0)

let correo = primeraLetra + primerApellido + "@" + dominio;  // Armo el correo
let correoMinuscula = correo.toLowerCase();                  // Todo a minúsculas

console.log("Nombre:", primerNombre, primerApellido);   // Muestro nombre
console.log("Correo generado:", correoMinuscula); 


// MÉTODOS ÚTILES PARA STRINGS


let texto = "  Hola Mundo  ";           // String con espacios al inicio y final

console.log("Original: '" + texto + "'");                     // Muestro original
console.log("Sin espacios: '" + texto.trim() + "'");          // Elimina espacios
console.log("Mayúsculas: " + texto.toUpperCase());            // Convierte a MAYÚSCULAS
console.log("Minúsculas: " + texto.toLowerCase());            // Convierte a minúsculas
console.log("¿Contiene 'Mundo'? " + texto.includes("Mundo")); // Busca texto dentro
console.log("Longitud: " + texto.length);                     // Cuenta caracteres


//BOOLEAN  

let edad = 15;
let puedeEntrar = edad >= 18;

console.log("Edad:", edad);
console.log("¿Puede entrar?", puedeEntrar);

//Operadores de comparacion 

/*
 Mayor que:  > 
 Menor que: <
 Menor o igual que: <= 
 Mayor o igual que: >= 
 igualdad: ===
 diferente: !==
*/

console.log("5 > 3:", 5 > 3);     // true  (5 es mayor que 3)
console.log("5 < 3:", 5 < 3);     // false (5 no es menor que 3)
console.log("5 >= 5:", 5 >= 5);   // true  (5 es mayor o igual que 5)
console.log("5 === 5:", 5 === 5); // true  (valor y tipo son iguales)
console.log("5 === '5':", 5 === '5'); // false (número vs texto)

//Sistema de descuento por membresía


console.log();
console.log('Sistema de descuento por membresía');
console.log();

let esMiembroPremium = true;            // ¿Es miembro premium?
let totalCompra = 150000;               // Total de la compra en pesos

let descuentoPremium = esMiembroPremium;               // true (es miembro)
let descuentoPorMonto = totalCompra > 100000;          // true (compró más de 100mil)

console.log("¿Es miembro premium?", esMiembroPremium);
console.log("¿Compra mayor a 100mil?", descuentoPorMonto);

// OR (||) - Basta con que una condición sea true
let aplicaAlgunDescuento = descuentoPremium || descuentoPorMonto;
console.log("¿Aplica algún descuento?", aplicaAlgunDescuento);

// OPERADORES LÓGICOS: && (Y), || (O), ! (NO)

console.log("true && true =", true && true);    // true (ambos true)
console.log("true && false =", true && false);  // false (uno es false)
console.log("true || false =", true || false);  // true (al menos uno true)
console.log("false || false =", false || false); // false (ambos false)
console.log("!true =", !true);                  // false (invierte)
console.log("!false =", !false);                // true (invierte)



// Descuento especial del 30%: necesita ambas condiciones
let descuentoEspecial = esMiembroPremium && (totalCompra > 100000);
console.log("¿Aplica descuento especial?", descuentoEspecial);

// Usando NOT (!) para preguntar lo contrario
let noAplicaDescuento = !descuentoEspecial;
console.log("¿No aplica el descuento especial?", noAplicaDescuento);



/* 
Los datos también pueden organizarse en estructuras, como arreglos(Arrays) u objetos; a estas se les llama estructuras de datos.
 Los arreglos y los objetos se utilizan para agrupar y gestionar colecciones de datos en JavaScript.

 2. Tipos de Datos Complejos 
Array: Un tipo especial de objeto utilizado para almacenar listas ordenadas de elementos bajo una sola variable (ej. [1, 2, 3]).
*/

let listaDeCompras = ["pan", "leche","chocolate","huevos", "queso"];

console.log("Lista de compras", listaDeCompras);
console.log();
console.log("Primer elemento (indice 0): ", listaDeCompras[0]);
console.log("Segundo elemento (índice 1): ", listaDeCompras[1]);
console.log(`Tercer elemento: ${listaDeCompras[2]}`);

console.log("Cantidad de items:", listaDeCompras.length);  

let ultimoIndice = listaDeCompras.length - 1;                  
console.log("Último elemento:", listaDeCompras[ultimoIndice]);

//Métodos para modificar arreglos


// push() - Agrega un elemento al FINAL

listaDeCompras.push("café");
console.log("Después de push('café'):", listaDeCompras);
console.log("Nueva longitud:", listaDeCompras.length);  

// pop() - Elimina el ÚLTIMO elemento y lo devuelve

let itemEliminado = listaDeCompras.pop();
console.log("Eliminé:", itemEliminado);                 
console.log("Después de pop():", listaDeCompras);       

// unshift() - Agrega un elemento al PRINCIPIO
listaDeCompras.unshift("jugo");
console.log("Después de unshift('jugo'):", listaDeCompras);

// shift() - Elimina el PRIMER elemento
let primerItem = listaDeCompras.shift();
console.log("Eliminé el primero:", primerItem);         
console.log("Después de shift():", listaDeCompras);      



//Lista de tareas con estado

// Arreglo que contiene objetos (cada tarea tiene nombre y estado)
let tareas = [
  { nombre: "Estudiar JavaScript", completada: false },  // Tarea 0: pendiente
  { nombre: "Hacer ejercicio", completada: true },       // Tarea 1: completada
  { nombre: "Comprar comida", completada: false },       // Tarea 2: pendiente
  { nombre: "Llamar a mamá", completada: false }         // Tarea 3: pendiente
];

console.log("=== MIS TAREAS ===");
console.log("Tarea 1:", tareas[0].nombre, "- Completada:", tareas[0].completada);
console.log("Tarea 2:", tareas[1].nombre, "- Completada:", tareas[1].completada);
console.log("Tarea 3:", tareas[2].nombre, "- Completada:", tareas[2].completada);
console.log("Tarea 4:", tareas[3].nombre, "- Completada:", tareas[3].completada);

// Agregar una tarea nueva al arreglo
let nuevaTarea = { nombre: "Leer un libro", completada: false };
tareas.push(nuevaTarea);
console.log("Nueva tarea agregada:", tareas[4].nombre);

// Marcar la primera tarea como completada
tareas[0].completada = true;
console.log("Actualicé tarea 1:", tareas[0]);

console.log("Total de tareas:", tareas.length); 


/*
Objectos: Un object  es una estructura de datos que guarda información en pares de clave: valor (key: value). A diferencia de los arreglos que usan índices numéricos, los objetos usan nombres (claves) para acceder a los valores. Las claves son strings. Los valores pueden ser cualquier tipo de dato: number, string, boolean, array, otro objeto. Los objetos se definen con llaves {}. Para acceder a un valor, se puede usar objeto.clave (notación de punto) o objeto["clave"] (notación de corchetes)
*/

//Perfil de usuario

let usuario = {
  nombre: "Ana",      // clave: "nombre", valor: "Ana"
  edad: 25,           // clave: "edad", valor: 25
  ciudad: "Bogotá"    // clave: "ciudad", valor: "Bogotá"
};

console.log("Objeto completo:", usuario);

// Notación de punto 
console.log("Nombre (notación punto):", usuario.nombre);   // Ana
console.log("Edad (notación punto):", usuario.edad);       // 25

// Notación de corchetes
console.log("Ciudad (notación corchetes):", usuario["ciudad"]);  // Bogotá

// Modificar una propiedad existente
usuario.edad = 26;      // Cambio la edad de 25 a 26
console.log("Edad actualizada:", usuario.edad);

// Agregar una nueva propiedad
usuario.profesion = "Programadora";  // Creo la clave "profesion" con su valor
console.log("Después de agregar profesión:", usuario);

// Eliminar una propiedad 
delete usuario.ciudad;   // Borro la clave "ciudad" y su valor
console.log("Después de eliminar ciudad:", usuario);

//Ejemplo objeto 2

let producto = {
  nombre: "Laptop Gamer",                    // String: nombre del producto
  precio: 2500000,                           // Number: precio en pesos
  disponible: true,                          // Boolean: true = hay stock
  etiquetas: ["electrónica", "computadores", "oferta"],  // Array: lista de etiquetas
  especificaciones: {                        // Objeto anidado: características técnicas
    marca: "Lenovo",
    ram: "16GB",
    almacenamiento: "512GB SSD"
  }
};

console.log("=== PRODUCTO ===");
console.log("Nombre:", producto.nombre);                     // String
console.log("Precio: $" + producto.precio);                  // Number
console.log("Disponible:", producto.disponible);             // Boolean
console.log("Primera etiqueta:", producto.etiquetas[0]);     // Accedo al array dentro del objeto
console.log("Marca:", producto.especificaciones.marca);      // Accedo al objeto dentro del objeto
console.log("RAM:", producto.especificaciones.ram);          // Otro valor del objeto anidado



/*

RESUMEN DE TIPOS DE DATOS:

NUMBER (número)
  → let precio = 1500;
  → Operaciones: + - * / % **

 STRING (texto)
  → let nombre = "Ana";
  → Métodos: .toLowerCase(), .toUpperCase(), .trim(), .length

  
BOOLEAN (verdadero/falso)
  → let puedeEntrar = edad >= 18;
  → Operadores: && (Y), || (O), ! (NO)

ARRAY (lista ordenada)
  → let lista = ["pan", "leche"];
  → Acceso: lista[0] (empieza en 0)
  → Métodos: .push(), .pop(), .length

OBJECT (pares clave-valor)
  → let usuario = {nombre: "Ana", edad: 25};
  → Acceso: usuario.nombre
*/

/* ASI SE CLONA Y SUBE CAMBIOS A REPOSITORIO DE GIT TRABAJANDO EN EQUIPO

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD (Lucia)
$ git clone https://github.com/kempsh661/blog-tecnologias-salud.git
Cloning into 'blog-tecnologias-salud'...
remote: Enumerating objects: 7, done.
remote: Counting objects: 100% (7/7), done.
remote: Compressing objects: 100% (4/4), done.
remote: Total 7 (delta 0), reused 7 (delta 0), pack-reused 0 (from 0)
Receiving objects: 100% (7/7), done.

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD (Lucia)
$ cd blog-tecnologias-salud 

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD/blog-tecnologias-salud (main)
$ git status 
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD/blog-tecnologias-salud (main)
$ git checkout -b rama-lucia 
Switched to a new branch 'rama-lucia'

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD/blog-tecnologias-salud (rama-lucia)
$ git branch 
  main
* rama-lucia

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD/blog-tecnologias-salud (rama-lucia)
$ git add . 

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD/blog-tecnologias-salud (rama-lucia)
$ git commit -m "blog-tecnologias-salud" 
[rama-lucia dbb2d36] blog-tecnologias-salud
 3 files changed, 83 insertions(+)
 create mode 100644 bio.css
 create mode 100644 img/generation_colombia_logo.jpg
 create mode 100644 index.html

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD/blog-tecnologias-salud (rama-lucia)
$ git push origin rama-lucia 
Enumerating objects: 7, done.
Counting objects: 100% (7/7), done.
Delta compression using up to 16 threads
Compressing objects: 100% (6/6), done.
Writing objects: 100% (6/6), 4.80 KiB | 4.80 MiB/s, done.
Total 6 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/kempsh661/blog-tecnologias-salud.git
   f6b0a83..dbb2d36  rama-lucia -> rama-lucia

Nessa@Nessa MINGW64 ~/OneDrive/Documents/Generation Colombia/GenerationPracticas/BIOTECH EN SALUD/blog-tecnologias-salud (rama-lucia)
$ 
*/

