class Estudiante{
    constructor(nombre, documento, edad, grado, nota){
        this.nombre = nombre;
        this.documento = documento;
        this.edad = edad;
        this.grado = grado;
        this.nota = nota;
    }

    registrarEstudiante(){
        return `Estudiante ${this.nombre} registrado exitosamente.`;
    }

    mostrarInformacion(){
        return `Nombre: ${this.nombre} <br>
                Documento: ${this.documento} <br>
                Edad: ${this.edad} <br>
                Grado: ${this.grado} <br>
                Nota: ${this.nota}`;
    }

    consultarAprobacion(){
        if(this.nota >= 3.0){
            return `El estudiante ${this.nombre} ha aprobado.`;
        } else {
            return `El estudiante ${this.nombre} no ha aprobado.`;
        }
    }
}

let estudiantes = {};

function registrarEstudiante(){

    const nombre = document.getElementById("nombre").value;
    const documento = document.getElementById("documento").value;
    const edad = parseInt(document.getElementById("edad").value);
    const grado = document.getElementById("grado").value;
    const nota = parseFloat(document.getElementById("nota").value);

    const estudiante = new Estudiante(nombre, documento, edad, grado, nota);

    estudiantes[nombre] = estudiante;

    document.getElementById("resultado").innerHTML = estudiante.registrarEstudiante();

}

function consultarInformacion(){

    const nombre = document.getElementById("nombre").value;

    if(estudiantes[nombre]){
        document.getElementById("resultado").innerHTML =
        estudiantes[nombre].mostrarInformacion();
    }else{
        document.getElementById("resultado").innerHTML =
        `El estudiante ${nombre} no está registrado.`;
    }

}

function consultarAprobacion(){

    const nombre = document.getElementById("nombre").value;

    if(estudiantes[nombre]){
        document.getElementById("resultado").innerHTML =
        estudiantes[nombre].consultarAprobacion();
    }else{
        document.getElementById("resultado").innerHTML =
        `El estudiante ${nombre} no está registrado.`;
    }

}