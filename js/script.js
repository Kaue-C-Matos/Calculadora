let resultado = document.querySelector("#resultado");
let teclas = document.querySelectorAll(".tecla");
let numeros = document.querySelectorAll(".num");
let limpar = document.querySelector("#limpar")
let igual = document.querySelector("#igual");

teclas.forEach(function(tecla){
    tecla.onclick = function(){
        if (resultado.textContent == "0" && tecla.classList.contains("num")) {
            resultado.innerHTML = tecla.textContent
        } else {
            resultado.innerHTML += tecla.textContent
        }
    }
})

limpar.onclick = function(){
    resultado.innerHTML = 0
}

igual.onclick = function(){
    resultado.innerHTML = eval(resultado.textContent)
}