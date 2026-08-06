const { listarLivros } = require("./listarLivros");
const {Livro} = require("./Livro");

function buscarLivros(titulo) {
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
        true
    )
    ];
 console.log("entrei buscar livros");

  const listaLivros = livros.filter((livro) => livro.titulo == titulo);
  console.log("-------------------------------------------");
   console.log('Livro buscado: ');
   console.log("-------------------------------------------");
   

for (let indice = 0; indice < listaLivros.length; indice++) {
        console.log("Título           :", listaLivros[indice].titulo.toUpperCase());

        console.log("Autor            :", listaLivros[indice].autor);
        console.log("Categoria        :", listaLivros[indice].categoria);
        console.log("Número de páginas:", listaLivros[indice].numeroDePaginas);
         if (listaLivros[indice].disponibilidade == true) {
            console.log("Disponibilidade  :  Sim");
        } else {
            console.log("Disponibilidade  :  Não");
        }
       
        console.log("-------------------------------------------");
    }
}


module.exports = {
    buscarLivros
};
