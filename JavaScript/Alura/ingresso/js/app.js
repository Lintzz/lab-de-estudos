function comprar() {
    let ingresso = document.getElementById('tipo-ingresso').value;
    let qtd = parseInt(document.getElementById('qtd').value);

    if (isNaN(qtd) || qtd <= 0) {
        alert("Insira uma quantidade válida.");
        return;
    }

    if (ingresso == 'pista') {
        comprarPista(qtd);
    } else if (ingresso == 'inferior') {
        comprarInferior(qtd);
    } else {
        comprarSuperior(qtd);
    }
}

function comprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qtdPista) {
        alert('erro');
    } else {
        qtdPista = qtdPista - qtd; 
        document.getElementById('qtd-pista').textContent = qtdPista;
    }
}

function comprarInferior(qtd) {
    let qtdInf = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd > qtdInf) {
        alert('erro');
    } else {
        qtdInf = qtdInf - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInf;
    }  
}

function comprarSuperior(qtd) {
    let qtdSup = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > qtdSup) {
        alert('erro');
    } else {
        qtdSup = qtdSup - qtd;
        document.getElementById('qtd-superior').textContent = qtdSup;
    }  
}

