alert('Boas vindas ao jogo do numero secreto');
let numeroMaximo = 5000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
let chute;
let tentativas = 1; 


while(chute != numeroSecreto) {
    chute = prompt(`Escolha um numero entre 1 e ${numeroMaximo}`);

    if (chute == numeroSecreto) {
        break;
    } else {
        if (chute > numeroSecreto){
            alert(`o numero secreto e menor que ${chute}`);`    `
        } else {
            alert(`o numero secreto e maior que ${chute}`);
        } 
        tentativas++ 
    }
}

let palavaraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`tu e pika mane, vc adivinhou o numero ${numeroSecreto} com ${tentativas} ${palavaraTentativa}.`);

// if (tentativas > 2){
//     alert(`tu e pika mane, vc adivinhou o numero ${numeroSecreto} com ${tentativas} tentativas`);
// }else{
//     alert(`tu e pika mane, vc adivinhou o numero ${numeroSecreto} com ${tentativas} tentativa`);
// }

