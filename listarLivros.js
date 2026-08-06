const {Livro} = require("./Livro");
const {dadosLivros} = require("./dadosLivros");

function listarLivros() {

    console.log("-------------------------------------------");
    console.log('Lista de livros: ');
    console.log("-------------------------------------------");
    for (let indice = 0; indice < dadosLivros.length; indice++) {
        
        console.log("Título           :", dadosLivros[indice].titulo.toUpperCase());
        console.log("Autor            :", dadosLivros[indice].autor);
        console.log("Categoria        :", dadosLivros[indice].categoria);
        console.log("Número de páginas:", dadosLivros[indice].paginas);
         if (dadosLivros[indice].disponivel == true) {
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
