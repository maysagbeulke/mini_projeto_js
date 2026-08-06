const prompt = require('prompt-sync')();
const {Livro} = require("./Livro");
function cadastrarLivro () {
console.log("enteri cadastrar livro");

const titulo = prompt("Digite um título: ");
const autor = prompt("Digite o autor: ");
const categoria = prompt("Digite a categoria: ");
const numeroDePaginas= prompt("Digite o número de páginas: ");
console.log(titulo , autor , categoria , numeroDePaginas);

let livro= new Livro();
 livro.titulo = titulo;
 livro.autor = autor;
 livro.categoria = categoria;
 livro.numeroDePaginas = numeroDePaginas;
 livro.disponibilidade = true;
 console.log(livro);


}

module.exports = {
    cadastrarLivro
};
