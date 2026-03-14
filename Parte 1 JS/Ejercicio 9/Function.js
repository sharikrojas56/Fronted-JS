let segundos = 0;
let intervalo;

const contador = document.getElementById("contador");

document.getElementById("iniciar").addEventListener("click", function(){

    intervalo = setInterval(function(){
        segundos++;
        contador.textContent = segundos;
    }, 1000);

});

document.getElementById("detener").addEventListener("click", function(){
    clearInterval(intervalo);
});

document.getElementById("reiniciar").addEventListener("click", function(){
    clearInterval(intervalo);
    segundos = 0;
    contador.textContent = segundos;
});