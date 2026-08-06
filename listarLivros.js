function listarLivros(livros) {
    console.log("entreiListarLivro");

    for (let indice = 0; indice < livros.length; indice++) {
        console.log("Título           :", livros[indice].titulo.toUpperCase());
        console.log("Autor            :", livros[indice].autor);
        console.log("Categoria        :", livros[indice].categoria);
        console.log("Número de páginas:", livros[indice].numeroDePaginas);
        console.log(
            "Disponibilidade  :",
            livros[indice].disponibilidade ? "Sim" : "Não"
        );
        console.log("-------------------------------------------");
    }
}

module.exports = {
    listarLivros
};
