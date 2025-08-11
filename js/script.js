let resultado = document.querySelector("#resultado");
let teclas = document.querySelectorAll(".tecla");
let numeros = document.querySelectorAll(".num");
let btnLimpar = document.querySelector("#limpar")
let btnIgual = document.querySelector("#igual");
let btnApagar = document.querySelector("#apagar")

const operadores = ["+", "-", "*", "/", "."];
const teclasNumeros = ["0","1","2","3","4","5","6","7","8","9"];
const teclasControle = ["Backspace", "Enter", "Delete","ArrowLeft","ArrowRight",];
const teclasPermitidas = operadores.concat(teclasNumeros, teclasControle)

function limpar(){
    resultado.value = 0
}

function calcular(){
    resultado.value = eval(resultado.value)
}


//Digitando pelo teclado
resultado.addEventListener("keydown", function(event){
    let tecla = event.key
    
    if(!teclasPermitidas.includes(tecla)){
        event.preventDefault()
    }

    if (resultado.value === "0" && !isNaN(tecla) && tecla !== " ") {
        resultado.value = "";
    }

    let ultimo = resultado.value.slice(-1);
    if(operadores.includes(ultimo) && operadores.includes(tecla)){
        event.preventDefault();
    }

    if(tecla === "Delete"){
        limpar();
    }

    if(tecla === "Enter"){
        calcular();
    }
})


//Digitando pelos botões
teclas.forEach(function(tecla){
    tecla.onclick = function(){
        if (resultado.value == "0" && tecla.classList.contains("num")) {
            resultado.value = tecla.textContent
        } else {
            resultado.value += tecla.textContent
        }
        let valor = resultado.value;
        if(valor.length >= 2){
            let penultimo = valor[valor.length - 2]
            let ultimo = valor[valor.length - 1]

            if(operadores.includes(penultimo) && operadores.includes(ultimo)){
                resultado.value = valor.slice(0, -1)
            }
        }
    }
})

btnApagar.onclick = function(){
    resultado.value = resultado.value.slice(0, -1)
}

btnLimpar.onclick = function(){
    limpar()
}

btnIgual.onclick = function(){
    calcular()
}