//Crear un botón que cada vez que se presione aumente un contador.


function aumentarContador() {
    let contador = document.getElementById("contador");
    let valor = parseInt(contador.innerText);
    valor++;
    contador.innerText = valor;
}