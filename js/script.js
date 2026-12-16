/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • ATIVIDADE DE FIXAÇÃO (15/12/2026)
   REVISÃO GERAL: AULAS 19 A 26 (OPERADORES ATÉ ES6+ E ASSINCRONISMO)
   ========================================================================== */

// Base de dados inicial fornecida para os exercícios:
const jogosIniciais = [
  {
    titulo: "Hollow Knight",
    genero: "Metroidvania",
    horas: 42,
    nota: 9.5,
    detalhes: { estudio: "Team Cherry", ano: 2017 }
  },
  {
    titulo: "Hades",
    genero: "Roguelike",
    horas: 35,
    nota: 9.2,
    detalhes: { estudio: "Supergiant Games", ano: 2020 }
  },
  {
    titulo: "Stardew Valley",
    genero: "Simulação",
    horas: 18,
    nota: 8.8
    // Nota: propositalmente sem o objeto "detalhes" para testar ?. e ??
  },
  {
    titulo: "Cyberbug Demo",
    genero: "Ação",
    horas: 5,
    nota: 5.4,
    detalhes: { estudio: null, ano: 2023 }
  }
];


/* ==========================================================================
   PARTE A • LÓGICA, FUNÇÕES, ARRAYS, ES6+ & ASSINCRONISMO (CONSOLE F12)
   ==========================================================================

   EXERCÍCIO 1 (Condicionais & Parâmetro Padrão):
   - Crie a função classificarNota(nota, corte = 7) que retorna:
     • "Obra-Prima" se nota >= 9
     • "Recomendado" se nota >= corte
     • "Abaixo da Média" caso contrário
   - Teste no console com as notas 9.5, 7.5 e 5.4.

   EXERCÍCIO 2 (Encadeamento: filter + map):
   - A partir de jogosIniciais, gere um novo array contendo apenas os TÍTULOS
     em letras maiúsculas dos jogos com mais de 20 horas jogadas.
   - Exiba o resultado no console.

   EXERCÍCIO 3 (Arrow Function + reduce):
   - Crie uma arrow function calcularTotalHoras(lista) que usa reduce() para
     somar o total de horas jogadas de qualquer lista de jogos passada.
   - Exiba no console o total de horas de jogosIniciais.

   EXERCÍCIO 4 (find + Optional Chaining ?. + Nullish Coalescing ??):
   - Crie uma função buscarEstudio(lista, tituloBuscado) que usa find() para
     localizar o jogo e retorna o nome do estúdio com acesso seguro (?. e ??),
     devolvendo "Estúdio não informado" caso o jogo, detalhes ou estudio não exista.
   - Teste no console com "Hollow Knight", "Stardew Valley", "Cyberbug Demo" e "GTA VI".

   EXERCÍCIO 5 (Desestruturação + Spread Imutável):
   - Crie a função registrarSessao(jogo, horasExtras) que extrai as horas com
     desestruturação e retorna uma NOVA CÓPIA do objeto jogo com as horas somadas
     (usando spread ...), sem modificar o objeto original.
   - Teste somando 3 horas em jogosIniciais[0] e comprove no console que o
     original continuou com 42h.

   EXERCÍCIO 6 (Operador Rest ...):
   - Crie a função calcularMediaNotas(...notas) que aceita qualquer quantidade
     de notas numéricas e retorna a média com 1 casa decimal.
   - Teste chamando calcularMediaNotas(9.5, 8.0, 7.5, 10).

   EXERCÍCIO 7 (Assincronismo & Event Loop):
   - Crie a função simularBackupNuvem(quantidade) que:
     1. Imprime "1. Iniciando backup na nuvem..."
     2. Agenda com setTimeout (2000ms) a mensagem:
        "2. Backup de [quantidade] jogos concluído com sucesso!"
     3. Imprime logo após (fora do setTimeout):
        "3. Interface liberada enquanto o backup roda em segundo plano."
   - Execute simularBackupNuvem(jogosIniciais.length) e observe a ordem no console.
   ========================================================================== */

// Escreva a resolução da Parte A abaixo:

console.log("atividade 1")
const classificarNota = function (nota, corte = 7) {
  if (nota >= 9) {
    console.log("Obra-Prima")
  }
  else if (nota >= corte) {
    console.log("Recomendado")
  }
  else {
    console.log("Abaixo da Média")
  };
};

const notas = classificarNota(5.4);

console.log("atividade 2")

const resultado = jogosIniciais.filter(function (jogo) {
  return jogo.horas > 20;
})
  .map(function (jogo) {
    return jogo.titulo.toUpperCase();
  });

console.log(resultado);

console.log("atividade 3")

const calcularTotalHoras = (lista) => {
  return lista.reduce((total, jogo) => total + jogo.horas, 0)
}
console.log("total de horas de jogosIniciais: ", calcularTotalHoras(jogosIniciais))

console.log("atividade 4")

const buscarEstudio = function (lista, tituloBuscado) {
  const jogosEncontrado = jogosIniciais.find(jogo => jogo.titulo === tituloBuscado)
  return jogosEncontrado?.detalhes?.estudio ?? "Estúdio não informado"
}

console.log(buscarEstudio(jogosIniciais, "Hollow Knight"))
console.log(buscarEstudio(jogosIniciais, "Stardew Valley"))
console.log(buscarEstudio(jogosIniciais, "Cyberbug Demo"))
console.log(buscarEstudio(jogosIniciais, "GTA VI"))

console.log("atividade 5")

const registrarSessao = function (jogo, horasExtras) {
  const { horas } = jogo
  return { ...jogo, horas: horas + horasExtras }
}
const jogoOriginal = jogosIniciais[0]
const jogoAtualizado = registrarSessao(jogoOriginal, 3)
console.log(jogoOriginal)
console.log(jogoAtualizado)

console.log("atividade 6")

const calcularMediaNotas = function (...notas) {
  const soma = notas.reduce((total, nota) => {
    return total + nota;
  }, 0)
  const media = soma / notas.length;
  return media.toFixed(1);
}

console.log(calcularMediaNotas(9.5, 8.0, 7.5, 10));


console.log("atividade 7")

const simularBackupNuvem = function(quantidade){
  console.log("1. Iniciando backup na nuvem...");

  setTimeout (() =>{
  console.log (`2. Backup de ${quantidade} jogos concluído com sucesso!`)
}, 2000);

console.log("3. Interface liberada enquanto o backup roda em segundo plano.")

}

console.log(simularBackupNuvem(jogosIniciais.length))
/* ==========================================================================
   PARTE B • DOM, EVENTOS, FORMULÁRIOS & LOCALSTORAGE (INTERFACE GAMEVAULT)
   ==========================================================================

   EXERCÍCIO 8 (Carregamento com localStorage & Renderização no DOM):
   - Leia a chave "gamevault_jogos" do localStorage com JSON.parse(). Se ainda
     não houver nada salvo, inicie a biblioteca copiando [...jogosIniciais].
   - Crie uma função renderizarBiblioteca(lista) que:
     1. Limpa #lista-jogos e cria um <li class="jogo-item"> para cada jogo,
        exibindo título, gênero, horas jogadas e um <span class="nota"> com a
        nota formatada (adicione classe "alta" se nota >= 8.5, ou "baixa" se nota < 6).
     2. Atualiza os 3 cards de resumo (#total-jogos, #total-horas e #media-notas)
        com base na lista completa da biblioteca.
   - Chame renderizarBiblioteca(biblioteca) ao iniciar a página.

   EXERCÍCIO 9 (Formulário, Validação, preventDefault & Persistência):
   - Escute o evento "submit" de #form-jogo impedindo o recarregamento da página.
   - Leia os campos #input-titulo, #input-genero, #input-horas e #input-nota.
   - Valide: título e gênero não podem estar vazios, horas deve ser >= 0 e nota
     deve estar entre 0 e 10.
   - Se for inválido: exiba mensagem de erro em #mensagem-form (classe "erro")
     e interrompa com return.
   - Se for válido: adicione o novo objeto à biblioteca, salve no localStorage
     com JSON.stringify(), exiba mensagem de sucesso (classe "sucesso"), limpe
     o formulário com reset() e atualize a tela!

   EXERCÍCIO 10 (Busca em Tempo Real com evento input):
   - Escute o evento "input" no campo #input-busca.
   - Filtre a biblioteca buscando jogos cujo título contenha o texto digitado
     (ignorando maiúsculas/minúsculas) e chame renderizarBiblioteca() passando
     a lista filtrada.

   EXERCÍCIO 11 (Validação de Persistência):
   - Cadastre um jogo novo pelo formulário, recarregue a página (F5) e verifique
     se o jogo continuou salvo e se os totais no topo foram recalculados.
   ========================================================================== */

// Escreva a resolução da Parte B abaixo:

 // Selecionar elementos HTML
const listaJogos = document.getElementById('lista-jogos');
const totalJogos = document.getElementById('total-jogos');
const totalHoras = document.getElementById('total-horas');
const mediaNotasElement = document.getElementById('media-notas');


// 1. Carregar dados do localStorage
let biblioteca = JSON.parse(localStorage.getItem('gamevault_jogos')) || [...jogosIniciais];


// 2. Função para renderizar a biblioteca
function renderizarBiblioteca(lista) {

    // Limpar a lista
    listaJogos.innerHTML = '';

    // Percorrer os jogos
    lista.forEach((jogo) => {

        // Criar elemento li
        const item = document.createElement('li');

        item.classList.add('jogo-item');

        // Definir classe da nota
        let classeNota = '';

        if (jogo.nota >= 8) {
            classeNota = 'alta';
        } else if (jogo.nota < 6) {
            classeNota = 'baixa';
        }

        // Inserir informações
        item.innerHTML = `
            <h3>${jogo.titulo}</h3>
            <p>Gênero: ${jogo.genero}</p>
            <p>Horas jogadas: ${jogo.horas}</p>
            <span class="nota ${classeNota}">
                ${jogo.nota}
            </span>
        `;

        // Adicionar na lista
        listaJogos.appendChild(item);

    });


    // 3. Atualizar total de jogos
    totalJogos.textContent = lista.length;


    // 4. Somar horas jogadas
    const somaHoras = lista.reduce((total, jogo) => {
        return total + jogo.horas;
    }, 0);

    totalHoras.textContent = somaHoras;


    // 5. Calcular média das notas
    const mediaNotas = lista.length > 0
        ? lista.reduce((total, jogo) => {
            return total + jogo.nota;
        }, 0) / lista.length
        : 0;

    mediaNotasElement.textContent = mediaNotas.toFixed(1);

}


// 6. Executar ao iniciar a página
renderizarBiblioteca(biblioteca);


// Selecionar elementos do formulário
const formJogo = document.getElementById('form-jogo');

const inputTitulo = document.getElementById('input-titulo');
const inputGenero = document.getElementById('input-genero');
const inputHoras = document.getElementById('input-horas');
const inputNota = document.getElementById('input-nota');

const mensagemForm = document.getElementById('mensagem-form');


// Escutar o envio do formulário
formJogo.addEventListener('submit', (event) => {

    // Impedir recarregamento da página
    event.preventDefault();


    // 1. Capturar os valores dos campos
    const titulo = inputTitulo.value.trim();
    const genero = inputGenero.value.trim();
    const horas = Number(inputHoras.value);
    const nota = Number(inputNota.value);


    // 2. Validar os campos
    if (
        titulo === '' ||
        genero === '' ||
        inputHoras.value === '' ||
        inputNota.value === '' ||
        horas < 0 ||
        nota < 0 ||
        nota > 10
    ) {

        mensagemForm.textContent = 'Preencha os campos corretamente!';
        mensagemForm.className = 'erro';

        return;
    }


    // 3. Criar novo objeto
    const novoJogo = {
        titulo: titulo,
        genero: genero,
        horas: horas,
        nota: nota
    };


    // 4. Adicionar o jogo à biblioteca
    biblioteca.push(novoJogo);


    // 5. Salvar no localStorage
    localStorage.setItem(
        'gamevault_jogos',
        JSON.stringify(biblioteca)
    );


    // 6. Exibir mensagem de sucesso
    mensagemForm.textContent = 'Jogo cadastrado com sucesso!';
    mensagemForm.className = 'sucesso';


    // 7. Limpar formulário
    formJogo.reset();


    // 8. Atualizar a biblioteca na tela
    renderizarBiblioteca(biblioteca);

});


const inputBusca = document.querySelector("#input-busca");

inputBusca.addEventListener("input", (evento) => {
    const textoDigitado = evento.target.value.toLowerCase();

    const jogosFiltrados = bibliotecaJogos.filter((jogo) =>
        jogo.titulo.toLowerCase().includes(textoDigitado)
    );

    renderizarBiblioteca(jogosFiltrados);
});
