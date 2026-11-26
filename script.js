// 1. BANCO DE PALAVRAS
const palavras = [
    {
    palavra: "JAVASCRIPT",
    tema: "Linguagem de Programação"
    },

    {
    palavra: "COMPUTADOR",
    tema: "Tecnologia"
    },

    {
    palavra: "PROGRAMAÇÃO",
    tema: "Desenvolvimento"
    },

    {
    palavra: "SENAI",
    tema: "Escola"
    },

    {
    palavra: "INTERNET",
    tema: "Tecnologia"
    },

    {
    palavra: "VOTUPORANGA",
    tema: "Cidade"
    },

    {
    palavra: "RIO PRETO",
    tema: "Cidade"
    },

    {
    palavra: "OBLITURADOR DE GALINHAS",
    tema: "Objeto engraçado"
    },

    {
    palavra: "ESCOLA",
    tema: "Educação"
    },
];

// 2. VARIÁVEIS DO JOGO
let palavraSorteada;
let letrasCorretas = [];
let letrasErradas = [];
let vidas = 6;
let jogoAtivo = true;

// 3. ELEMENTOS DO HTML
const elementoPalavra = document.getElementById("palavra");
const elementoVidas = document.getElementById("vidas");
const elementoMensagem = document.getElementById("mensagem");
const elementoTeclado = document.getElementById("teclado");
const elementoDesenho = document.getElementById("desenho");

// 4. DESENHO DA FORCA
const desenhos = [
`
 +---+
 |   |
     |
     |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
     |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
 |   |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|   |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|\\  |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|\\  |
/    |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|\\  |
/ \\  |
     |
=========
`
];

// 5. INICIAR O JOGO
function iniciarJogo() {

    // Sorteia uma palavra aleatória
    const indice = Math.floor(
        Math.random() * palavras.length
    );

    palavraSorteada = palavras[indice].palavra;
    const temaSorteado = palavras[indice].tema;


    // MOSTRA O TEMA SORTEADO NA TELA
    tema.textContent = "Tema: " + temaSorteado;

    // Reinicia as variáveis
    letrasCorretas = [];
    letrasErradas = [];
    vidas = 6;
    jogoAtivo = true;

    // Atualiza a tela
    elementoMensagem.textContent =
        "Escolha uma letra para começar!";

    elementoVidas.textContent = vidas;

    elementoDesenho.textContent = desenhos[0];

    mostrarPalavra();
    criarTeclado();
}

// 6. MOSTRAR AS LETRAS DA PALAVRA
function mostrarPalavra() {

    elementoPalavra.innerHTML = "";

    for (let letra of palavraSorteada) {

        const div = document.createElement("div");

        div.classList.add("letra");

        if (letra == "") {
            div.textContent = "";
            div.style.border = "none";
        } else if (letrasCorretas.includes(letra)) {
            div.textContent = letra;
        }

        elementoPalavra.appendChild(div);
    }
}

// 7. CRIAR TECLADO
function criarTeclado() {

    elementoTeclado.innerHTML = "";

    const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let letra of alfabeto) {

        const botao = document.createElement("button");

        botao.textContent = letra;

        botao.addEventListener("click", function() {
            verificarLetra(letra, botao);
        });

        elementoTeclado.appendChild(botao);
    }
}

// 8. VERIFICAR SE A LETRA ESTÁ NA PALAVRA
function verificarLetra(letra, botao) {

    if (!jogoAtivo) return;

    botao.disabled = true;

    if (palavraSorteada.includes(letra)) {

        // Letra correta
        letrasCorretas.push(letra);

        mostrarPalavra();

        elementoMensagem.textContent =
            "Muito bem! Você acertou!";

    } else {

        // Letra errada
        letrasErradas.push(letra);

        vidas--;

        elementoVidas.textContent = vidas;

        elementoDesenho.textContent = desenhos[6 - vidas];

        elementoMensagem.textContent =
            "Ops! Você errou uma letra!";
    }

    verificarFimDeJogo();
}

// 9. VERIFICAR VITÓRIA OU DERROTA
function verificarFimDeJogo() {

    if (vidas === 0) {

        jogoAtivo = false;

        elementoMensagem.textContent =
            "Você perdeu! A palavra era: " + palavraSorteada;

        return;
    }

    if ([...palavraSorteada].every(
        letra => letra === "" || letrasCorretas.includes(letra)
    )) {
         jogoAtivo = false;
        elementoMensagem.textContent = "🎉 Parabéns! Você venceu!";
    }
}

// 10. BOTÃO DE REINICIAR
document.getElementById("reiniciar")
    .addEventListener("click", iniciarJogo);

// 11. COMEÇAR AUTOMATICAMENTE
iniciarJogo();
