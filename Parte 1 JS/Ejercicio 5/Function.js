//Crear un input y un botón para agregar elementos a una lista.}
//createElement
//appendChild

function agregarTarea() {
    let input = document.getElementById("tarea");
    let texto = input.value;
    let li = document.createElement("li");
    li.innerText = texto;
    let lista = document.getElementById("listaTareas");
    lista.appendChild(li);
    input.value = "";
}