const {dadosLivros} = require("./dadosLivros");


function exibirEstatisticas() {
    let totalLivros = 0;
    let totalLivrosD = 0;
    let totalLivrosI = 0;
    let somaPaginas = 0;
    let media = 0;

    for (let indice = 0; indice < dadosLivros.length; indice++) {
        totalLivros = totalLivros +1;
         if (dadosLivros[indice].disponivel == true) {
            totalLivrosD = totalLivrosD +1;
            
        } else {
            totalLivrosI = totalLivrosI +1;
        }
        //usei o Number para considerar como numero, pois tava pegando comno texto
    somaPaginas += Number(dadosLivros[indice].paginas);
    media = somaPaginas / totalLivros;
    }  
     console.log("Total de livros cadastrados:" , totalLivros);
     console.log("Total livros disponíveis:", totalLivrosD); 
     console.log("Total livros indisponíveis:" , totalLivrosI);
     console.log('Média de págnas por livro:' , media);
    console.log("Total páginas de todos os livros:", somaPaginas);

}

module.exports = {
    exibirEstatisticas
};