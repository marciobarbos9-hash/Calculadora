function adicionarValor(valor) {
    let display = document.getElementById('display');
    display.value += valor;
}
function calcular() {
    let display = document.getElementById('display');

   let resultado = eval(display.value.replaceAll(',', '.' ));
   display.value = resultado.toLocaleString('pt-BR');
}
function limpar() {
    let display = document.getElementById('display');
    display.value = '';
}
document.addEventListener('keydown', function(event) {
    if(event.key === 'Enter') {
        calcular();
    }});
document.addEventListener('keydown', function(event) {
    if(event.key === 'Delete') {
        limpar();
    }});