const lampada_imagem = document.querySelector('#lampada')

const apagar_lampada = document.querySelector('#apagar')
const acender_lampada = document.querySelector('#acender')

apagar_lampada.addEventListener('click',apagar2)
acender_lampada.addEventListener('click',acender2)

function apagar2(){
    lampada_imagem.src = 'assets/images/lampada-apagada.png'
}

function acender2(){
    lampada_imagem.src = 'assets/images/lampada-acesa.png'
}