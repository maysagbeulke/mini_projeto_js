const {Livro} = require("./Livro");

function listarLivros() {

    console.log("entreiListarLivro");
    const livros = [
    new Livro(
        "Anne de Green Gables",
        "L.M. Montgomery",
        "Romance",
        350,
        true
    ),
    new Livro(
        "Um Estudo em Vermelho",
        "Arthur Conan Doyle",
        "Policial",
        176,
        false
    )
    ];
    for (let indice = 0; indice < livros.length; indice++) {
        console.log("Título           :", livros[indice].titulo.toUpperCase());
        console.log("Autor            :", livros[indice].autor);
        console.log("Categoria        :", livros[indice].categoria);
        console.log("Número de páginas:", livros[indice].numeroDePaginas);
         if (livros[indice].disponibilidade == true) {
            console.log("Disponibilidade  :  Sim");
        } else {
            console.log("Disponibilidade  :  Não");
        }
       
        console.log("-------------------------------------------");
    }
}

module.exports = {
    listarLivros
};
