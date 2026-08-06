class Livro {
    constructor(titulo, autor, categoria, numeroDePaginas, disponibilidade) {
        this.titulo = titulo;
        this.autor = autor;
        this.categoria = categoria;
        this.numeroDePaginas = numeroDePaginas;
        this.disponibilidade = disponibilidade;
    }
}


module.exports = {
    Livro
};
