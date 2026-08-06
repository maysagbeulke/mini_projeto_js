const {Livro} = require("./Livro");
const {dadosLivros} = require("./dadosLivros");


function listarDisponiveis() {
   
const livrosDisponiveis = dadosLivros.filter((livros) => livros.disponivel == true);
   console.log("-------------------------------------------");
   console.log('Livros disponíveis: ');
   console.log("-------------------------------------------");

for (let indice = 0; indice < livrosDisponiveis.length; indice++) {
        console.log("Título           :", livrosDisponiveis[indice].titulo.toUpperCase());

        console.log("Autor            :", livrosDisponiveis[indice].autor);
        console.log("Categoria        :", livrosDisponiveis[indice].categoria);
        console.log("Número de páginas:", livrosDisponiveis[indice].paginas);
         if (livrosDisponiveis[indice].disponivel == true) {
            console.log("Disponibilidade  :  Sim");
        } else {
            console.log("Disponibilidade  :  Não");
        }
       
        console.log("-------------------------------------------");
    }
}
module.exports = {
    listarDisponiveis
};