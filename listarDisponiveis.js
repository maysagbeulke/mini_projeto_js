const {Livro} = require("./Livro");

function listarDisponiveis() {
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
    console.log("enteri no listar disponiveis");
const livrosDisponiveis = livros.filter((livros) => livros.disponibilidade == true);
   console.log("-------------------------------------------");
   console.log('Livros disponiveis: ');
   console.log("-------------------------------------------");

for (let indice = 0; indice < livrosDisponiveis.length; indice++) {
        console.log("Título           :", livrosDisponiveis[indice].titulo.toUpperCase());

        console.log("Autor            :", livrosDisponiveis[indice].autor);
        console.log("Categoria        :", livrosDisponiveis[indice].categoria);
        console.log("Número de páginas:", livrosDisponiveis[indice].numeroDePaginas);
         if (livrosDisponiveis[indice].disponibilidade == true) {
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