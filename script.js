console.log("Sistema Conecta Saber Iniciado!");
console.log("====================================")
console.log("Bem-vindo à Biblioteca Conecta Saber!");

// Exercício 1: Biblioteca Conecta Saber
const nomeBiblioteca = "Conecta Saber";
let totalDeLivros = 150;

totalDeLivros += 5;

console.log("Nome da Biblioteca:", nomeBiblioteca);
console.log("Total de livros atualizado:", totalDeLivros);

// Exercício 2: Comparador Seguro
console.log("====================================")
console.log("Comparador Seguro:");

let codigoDigitado = "10";
let codigoOriginal = 10;
console.log("Valor digitado (string):", codigoDigitado);
console.log("Valor original (number):", codigoOriginal);

console.log("Comparação com == :", codigoDigitado == codigoOriginal);
console.log("Comparação com === :", codigoDigitado === codigoOriginal);



// Exercício 3: Controle de Temperatura
console.log("====================================")
let temperatura = 28;
console.log("Temperatura atual:", temperatura, "°C");

let mensagemAr = temperatura > 25 
    ? "Ligar Ar-condicionado"
    : "Manter Desligado";

console.log("Controle de temperatura:", mensagemAr);

// Desafio: Checkout Biblioteca Conecta Saber
console.log("====================================")
console.log("CHECKOUT BIBLIOTECA CONECTA SABER");

const livro = {
    titulo: "JavaScript Avançado",
    categoria: "Adulto", 
    estoque: 3,
    isDisponivel: true
};


let nomeUsuario = "Carlos Oliveira";
let idadeUsuario = 25;
let temMultaPendente = false;
let quantidadeLivrosPossuidos = 2;


let podeAlugar =
    livro.isDisponivel &&
    !temMultaPendente &&
    (livro.categoria !== "Adulto" || idadeUsuario >= 18) &&
    quantidadeLivrosPossuidos < 3;


const diasAtraso = 7;
const valorPorDia = 2.50;
const valorDaMulta = diasAtraso * valorPorDia;



console.log(`Usuário: ${nomeUsuario}`);
console.log(`Livro Requisitado: ${livro.titulo} (Categoria: ${livro.categoria})`);
console.log("-----------------------------------------");
console.log("Análise de Crédito:");
console.log(`- Idade: ${idadeUsuario} anos ${idadeUsuario >= 18 ? "(OK)" : "(Não permitido)"}`);
console.log(`- Possui multas pendentes: ${temMultaPendente ? "Sim" : "Não"}`);
console.log(`- Estoque disponível: ${livro.isDisponivel ? "Sim" : "Não"}`);
console.log("-----------------------------------------");
console.log(`STATUS DO EMPRÉSTIMO: ${podeAlugar ? "APROVADO" : "NEGADO"}`);
console.log(`Valor de multas anteriores quitadas: R$ ${valorDaMulta.toFixed(2)}`);