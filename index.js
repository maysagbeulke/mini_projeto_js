const prompt = require('prompt-sync')();
const {listarLivros} = require("./listarLivros");

let escolhaMenu;

var livros =[
  {
    titulo: "Anne de Green Gables",
    autor: "L.M.Montgomery",
    categoria: "romance",
    numeroDePaginas:350,
    disponibilidade: true
  },
  {
   titulo: "Um Estudo em Vermelho",
    autor: "Arthur Conan Doyle",
    categoria: "policial",
    numeroDePaginas:176,
    disponibilidade: false
  }
];

/*function listarLivros() {
    console.log("entreiListarLivro");
    //console.log("tamanho array biblioteca",biblioteca.length);
    for(let indice = 0; indice < biblioteca.length; indice++) {
        console.log("Título           : " , biblioteca[indice].titulo.toUpperCase());
        console.log("Autor            : " , biblioteca[indice].autor);
        console.log("Categoria        : " , biblioteca[indice].categoria);
        console.log("Número de páginas: " , biblioteca[indice].numeroDePaginas);
        if (biblioteca[indice].disponibilidade == true) {
            console.log("Disponibilidade  :  Sim");
        } else {
            console.log("Disponibilidade  :  Não");
        }
        //console.log("Disponibilidade  : " , biblioteca[indice].disponibilidade);
        console.log("------------------------------------------------------");
    }
}*/

//do {
console.log("=============================");
console.log("SISTEMA DE BIBLIOTECA");
console.log("=============================");
console.log("1-Listar livros");
console.log("2-Buscar livro");
console.log("3- Listar livros diponíveis");
console.log("4- Cadastrar livro");
console.log("5- Realizar empréstimo");
console.log("6- Realizar devolução");
console.log("7- Extrair estatísticas");
console.log("0- Sair");

escolhaMenu = prompt("Escolha a opção: ");
console.log(escolhaMenu);
console.log(typeof escolhaMenu);
console.log(escolhaMenu.length);

switch(escolhaMenu) {
    case "0":
        console.log("entrei no case0");
        break;
    case "1":
        console.log("entrei no case1");
        listarLivros(livros);
        break;


    default:
    console.log('categoria invalida');
}



//} while (escolhaMenu != "0");