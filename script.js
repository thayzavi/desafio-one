let amigos = [];
let resultadoElemento = document.getElementById('resultado');

function adicionarAmigo() {
    const nomeAmigo = document.getElementById('nome-amigo').value.trim();

    if (nomeAmigo === '') {
        alert('Por favor, digite um nome válido!');
        return;
    }

    if (amigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado!');
        return;
    }

    amigos.push(nomeAmigo);
    document.getElementById('nome-amigo').value = '';
    atualizarListaAmigos();
}

function atualizarListaAmigos() {
    const listaAmigosElemento = document.getElementById('lista-amigos');
    listaAmigosElemento.textContent = amigos.join(', ');
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos dois amigos para o sorteio!');
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];

    resultadoElemento.textContent = `O amigo secreto sorteado é: ${amigoSorteado}!`;
}

function reiniciar() {
    amigos = [];
    document.getElementById('nome-amigo').value = '';
    document.getElementById('lista-amigos').textContent = '';
    resultadoElemento.textContent = '';
}