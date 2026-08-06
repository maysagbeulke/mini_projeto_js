const {dadosLivros} = require("./dadosLivros");
function realizarDevolucao(titulo) {
    
    const livroParaDevolucao = dadosLivros.filter((livro) => livro.titulo == titulo);
    
if (livroParaDevolucao[0].disponivel == false) {
     
        for (let indice = 0; indice < dadosLivros.length; indice++) {
            if (dadosLivros[indice].titulo == titulo) {
                 dadosLivros[indice].disponivel = true; //altera para disponivel
                
            }
        }
         console.log("Livro devolvido com sucesso!");
           
        } else {
            console.log("Livro não encontrado!");
        }

}
module.exports = {
    realizarDevolucao
};