function sumar(){
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var resultado = num1 + num2;
    document.getElementById("resultado").innerHTML = "La suma es: " + resultado;
}

function restar(){
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var resultado = num1 - num2;
    document.getElementById("resultado").innerHTML = "La resta es: " + resultado;
}

function multiplicar(){
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var resultado = num1 * num2;
    document.getElementById("resultado").innerHTML = "La multiplicación es: " + resultado;
}

function dividir(){
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);       
    if(num2 === 0){
        document.getElementById("resultado").innerHTML = "No se puede dividir por cero.";
    } else {
        var resultado = num1 / num2;
        document.getElementById("resultado").innerHTML = "La división es: " + resultado;
    }
}
