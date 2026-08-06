const {dadosLivros} = require("./dadosLivros");

function realizarEmprestimo(titulo) {

const livroParaEmprestar = dadosLivros.filter((livro) => livro.titulo == titulo);

if (livroParaEmprestar[0].disponivel == true) {
    dadosLivros[0].disponivel = false; //altera para indisponivel
            console.log("Livro emprestado com sucesso!");
        } else {
            console.log("Livro indisponível!");
        }
}
module.exports = {
    realizarEmprestimo
};
