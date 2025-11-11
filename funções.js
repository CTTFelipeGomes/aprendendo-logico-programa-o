const botao = document.querySelector('#btn')

function chamaFuncao() {
    alert('Olá')
    segundafuncao()
    terceiraFuncao()
    quartaFuncao()
    quintaFuncao()
}

function segundafuncao() {
    alert("Segunda funcao chamada")
}

function terceiraFuncao() {
    alert(" Terceira Funcao chamada")
}
function quartaFuncao() {
    alert(" Quarta Funcao chamada")
}
function quintaFuncao() {
    alert(" Quinta Funcao chamada")
}

botao.addEventListener('click', chamaFuncao)

