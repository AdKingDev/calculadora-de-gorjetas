const valor = document.querySelector('#ivalor');
const percentual = document.querySelector('#ipercentual');
const botao = document.querySelector('.botao');
const texto = document.querySelector('.resultado')
const inputs = document.querySelectorAll('input');

function calcularGorjeta() {
    const valorReais = Number(valor.value);
    const valorPorc = Number(percentual.value);
    
    if ((valor.value === '' || valorReais <= 0) || (percentual.value === '' || valorPorc <= 0)) {
        texto.textContent = 'Preencha os campos corretamente!'
    } else {
        const valorTotal = valorReais + ((valorReais * valorPorc) / 100);
    
        texto.textContent = `TOTAL: ${valorTotal.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}`;
    }  
}

botao.addEventListener('click', function() {
    calcularGorjeta();
});

inputs.forEach(function(input) {
    input.addEventListener('keyup', function(evento) {
        if (evento.key === 'Enter') {
            calcularGorjeta();
        } else {
            return;
        }
    })
});