const botao = document.querySelector("#botao")

const titulo = document.querySelector("#titulo")

function trocaTexto(){
    titulo.innerText= "Felipe"
   
}

botao.addEventListener("click" , trocaTexto)


