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