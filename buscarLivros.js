const { listarLivros } = require("./listarLivros");
const {Livro} = require("./Livro");
const {dadosLivros} = require("./dadosLivros");


function buscarLivros(titulo) {

  const listaLivros = dadosLivros.filter((livro) => livro.titulo == titulo);
  console.log("-------------------------------------------");
   console.log('Livro buscado: ');
   console.log("-------------------------------------------");
   

for (let indice = 0; indice < listaLivros.length; indice++) {
        console.log("Título           :", listaLivros[indice].titulo.toUpperCase());

        console.log("Autor            :", listaLivros[indice].autor);
        console.log("Categoria        :", listaLivros[indice].categoria);
        console.log("Número de páginas:", listaLivros[indice].paginas);
         /*if (listaLivros[indice].disponivel == true) {
            console.log("Disponibilidade  : Sim");
        } else {
            console.log("Disponibilidade  : Não");
        }*/ //troquei para ternário
       console.log("Disponibilidade  :", listaLivros[indice].disponivel ? "Sim" : "Não");

       
        console.log("-------------------------------------------");
    }
}


module.exports = {
    buscarLivros
};
