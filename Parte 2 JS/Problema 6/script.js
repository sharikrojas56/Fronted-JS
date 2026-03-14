class Libro {

    constructor(titulo, autor){
        this.titulo = titulo;
        this.autor = autor;
        this.disponible = true;
    }

    prestarLibro(){
        this.disponible = false;
    }

    devolverLibro(){
        this.disponible = true;
    }

}

let biblioteca = [];

function agregarLibro(){

    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;

    if(titulo === "" || autor === ""){
        alert("Debe completar todos los campos");
        return;
    }

    const libro = new Libro(titulo,autor);

    biblioteca.push(libro);

    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";

    mostrarLibros();
}

function mostrarLibros(){

    const contenedor = document.getElementById("listaLibros");

    contenedor.innerHTML = "";

    biblioteca.forEach((libro,index)=>{

        contenedor.innerHTML += `
        <div class="card">

        <h3>${libro.titulo}</h3>
        <p>Autor: ${libro.autor}</p>
        <p>Estado: ${libro.disponible ? "Disponible" : "Prestado"}</p>

        <button onclick="prestar(${index})">Prestar</button>
        <button onclick="devolver(${index})">Devolver</button>

        </div>
        `;

    });
}

function prestar(index){

    if(biblioteca[index].disponible){
        biblioteca[index].prestarLibro();
    }else{
        alert("El libro ya está prestado");
    }

    mostrarLibros();
}

function devolver(index){

    biblioteca[index].devolverLibro();

    mostrarLibros();
}