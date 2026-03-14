class Vehiculo {
    constructor(nombre, velocidad = 0){
        this.nombre = nombre;
        this.velocidad = velocidad;
    }

    aumentarVelocidad(){
        this.velocidad += 10;
    }

    disminuirVelocidad(){
        if(this.velocidad > 0){
            this.velocidad -= 10;
        }
    }

    mostrarEstado(){
        return `${this.nombre} - Velocidad actual: ${this.velocidad} km/h`;
    }
}

// lista de vehículos
let vehiculos = [];

// agregar vehículo
function agregarVehiculo(){

    const nombre = document.getElementById("nombreVehiculo").value;

    const vehiculo = new Vehiculo(nombre);

    vehiculos.push(vehiculo);

    mostrarVehiculos();
}

// mostrar vehículos
function mostrarVehiculos(){

    const contenedor = document.getElementById("listaVehiculos");

    contenedor.innerHTML = "";

    vehiculos.forEach((vehiculo, index)=>{

        contenedor.innerHTML += `
        <div class="card">
            <p>${vehiculo.mostrarEstado()}</p>

            <button onclick="acelerar(${index})">Aumentar velocidad</button>
            <button onclick="frenar(${index})">Disminuir velocidad</button>
        </div>
        `;
    });
}

// aumentar velocidad
function acelerar(index){

    vehiculos[index].aumentarVelocidad();

    mostrarVehiculos();
}

// disminuir velocidad
function frenar(index){

    vehiculos[index].disminuirVelocidad();

    mostrarVehiculos();
}