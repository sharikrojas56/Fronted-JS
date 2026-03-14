class Producto {
    constructor(nombre, precio, cantidad, imagen) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
        this.imagen = imagen;
    }

    calcularTotal() {
        return this.precio * this.cantidad;
    }
    
}

let carrito = [];

function agregarCarrito(nombre, precio, cantidad, imagen){

    const producto = new Producto(nombre,precio,cantidad,imagen);

    //localStorage guarda información en el navegador del usuario para que no se pierda aunque se recargue o cambie de página.
    //En este caso, se utiliza para guardar el carrito de compras del usuario, permitiendo que los productos agregados
    //al carrito se mantengan disponibles incluso después de cerrar o recargar la página.
    let datos = localStorage.getItem("carrito");

    if(datos){

        //Convierte el texto guardado en datos nuevamente en un carrito usable en JavaScript (un array de productos).
        //Para poder usar los productos del carrito en el programa, por ejemplo mostrarlos en pantalla,
        //agregarlos o eliminarlos.
        carrito = JSON.parse(datos);
    }

    carrito.push(producto);

    //JSON.stringify() convierte un objeto o array de JavaScript en texto (JSON) para poder guardarlo o enviarlo.
    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito");
}

function mostrarCarrito(){

    let contenedor = document.getElementById("carrito");

    if(!contenedor) return;

    //localStorage sirve para guardar datos en el navegador para que no se pierdan al recargar o cambiar de página.
    //En este caso, se usa para guardar el carrito de compras del usuario.
    let datos = localStorage.getItem("carrito");

    if(datos){
        carrito = JSON.parse(datos);
    }

    contenedor.innerHTML = "";

    //Variable para calcular el costo total del carrito
    let total = 0;

    carrito.forEach((producto, index) => {

    contenedor.innerHTML += `
    <div class="card">
        <div class="image">
        <img src="${producto.imagen}" width="80">
        </div>
        <p>${producto.nombre}</p>
        <span>$${producto.precio}</span>
        <p>Cantidad: ${producto.cantidad}</p>

        <button onclick="aumentarCantidad(${index})">+</button>
        <button onclick="disminuirCantidad(${index})">-</button>
        <button onclick="eliminarProducto(${index})">Eliminar</button>
    </div>
    `;

    //Se suma al total el precio del producto multiplicado por la cantidad
    total += producto.precio * producto.cantidad;

    });

    //Se muestra el costo total del carrito en el elemento con id="total"
    const totalElemento = document.getElementById("total");

    if(totalElemento){
        totalElemento.textContent = total;
    }
}

mostrarCarrito();

function eliminarProducto(index){

    carrito.splice(index,1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
}

function aumentarCantidad(index){

    carrito[index].cantidad++;

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
}

function disminuirCantidad(index){

    if(carrito[index].cantidad > 1){
        carrito[index].cantidad--;
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
}