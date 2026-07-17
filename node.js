
const livros = [];

module.exports = livros;

const livros = require("./dados");

function cadastrarLivro(id, titulo, autor, ano) {
    const livro = {
        id,
        titulo,
        autor,
        ano
    };

    livros.push(livro);
    console.log("Livro cadastrado com sucesso!");
}

function listarLivros() {
    if (livros.length === 0) {
        console.log("Nenhum livro cadastrado.");
        return;
    }

    console.log("\nLista de Livros:");

    livros.forEach((livro) => {
        console.log(`
ID: ${livro.id}
Título: ${livro.titulo}
Autor: ${livro.autor}
Ano: ${livro.ano}
--------------------------`);
    });
}

function buscarLivro(id) {
    const livro = livros.find((livro) => livro.id === id);

    if (livro) {
        console.log("\nLivro encontrado:");
        console.log(livro);
    } else {
        console.log("Livro não encontrado.");
    }
}

function removerLivro(id) {
    const indice = livros.findIndex((livro) => livro.id === id);

    if (indice !== -1) {
        livros.splice(indice, 1);
        console.log("Livro removido com sucesso!");
    } else {
        console.log("Livro não encontrado.");
    }
}

module.exports = {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
};

const {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
} = require("./funcoes");

cadastrarLivro(1, "Dom Casmurro", "Machado de Assis", 1899);
cadastrarLivro(2, "O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943);
cadastrarLivro(3, "1984", "George Orwell", 1949);

listarLivros();

buscarLivro(2);

removerLivro(2);

listarLivros();
