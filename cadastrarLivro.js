const prompt = require('prompt-sync')();
const {Livro} = require("./Livro");
const {dadosLivros} = require("./dadosLivros");
function cadastrarLivro () {
    
    const titulo = prompt("Digite um título: ");
    const autor = prompt("Digite o autor: ");
    const categoria = prompt("Digite a categoria: ");
    const paginas= prompt("Digite o número de páginas: ");
   
    let livro= new Livro();
    livro.titulo = titulo;
    livro.autor = autor;
    livro.categoria = categoria;
    livro.paginas = paginas;
    livro.disponivel = true;
    
    dadosLivros.push(livro);
    console.log("-------------------------------------------");
    console.log("Título           :", livro.titulo.toUpperCase());

    console.log("Autor            :", livro.autor);
    console.log("Categoria        :", livro.categoria);
    console.log("Número de páginas:", livro.paginas);
    if (livro.disponivel == true) {
        console.log("Disponibilidade  :  Sim");
    } else {
        console.log("Disponibilidade  :  Não");
    }
        
    console.log("-------------------------------------------");
    console.log ("O livro foi salvo com sucesso!");
    console.log("-------------------------------------------");
}

module.exports = {
    cadastrarLivro
};
