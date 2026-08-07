const prompt = require('prompt-sync')();
const {listarLivros} = require("./listarLivros");
const {buscarLivros} = require("./buscarLivros");
const {listarDisponiveis} = require("./listarDisponiveis");
const {cadastrarLivro} = require("./cadastrarLivro");
const {realizarEmprestimo} = require("./realizarEmprestimo");
const {realizarDevolucao} = require("./realizarDevolucao");
const {exibirEstatisticas} = require("./exibirEstatisticas");

let escolhaMenu;
let titulo;

do {
    console.log("=============================");
    console.log("SISTEMA DE BIBLIOTECA");
    console.log("=============================");
    console.log("1- Listar livros");
    console.log("2- Buscar livro");
    console.log("3- Listar livros diponíveis");
    console.log("4- Cadastrar livro");
    console.log("5- Realizar empréstimo");
    console.log("6- Realizar devolução");
    console.log("7- Extrair estatísticas");
    console.log("0- Sair");

    escolhaMenu = prompt("Escolha a opção: ");

    switch(escolhaMenu) {
        case "0":
            break;
        case "1":
            listarLivros();
            break;
        case "2":
            titulo = prompt("Digite um título: ");
            buscarLivros(titulo);
            break;
        case "3":
            listarDisponiveis();
            break;
        case "4":
            cadastrarLivro();
            break;
        case "5":
            titulo = prompt("Digite um título: ");
            realizarEmprestimo(titulo);
            break;
        case "6":
            titulo = prompt("Digite um título: ");
            realizarDevolucao(titulo);
            break;
        case "7":
            exibirEstatisticas();
            break;

        default:
        console.log('categoria invalida');
    }

} while (escolhaMenu != "0");