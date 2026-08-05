const livros = [];

module.exports = livros;

const livros = require("./dados");

function cadastrarLivro(id, titulo, autor, ano) {

    const livroExistente = livros.find((livro) => livro.id === id);

    if (livroExistente) {
        return {
            sucesso: false,
            mensagem: "Já existe um livro com esse ID."
        };
    }

    const livro = {
        id,
        titulo,
        autor,
        ano
    };

    livros.push(livro);

    return {
        sucesso: true,
        mensagem: "Livro cadastrado com sucesso!",
        livro
    };
}

function listarLivros() {
    return livros;
}

function buscarLivro(id) {
    return livros.find((livro) => livro.id === id);
}

function removerLivro(id) {
    const indice = livros.findIndex((livro) => livro.id === id);

    if (indice === -1) {
        return {
            sucesso: false,
            mensagem: "Livro não encontrado."
        };
    }

    livros.splice(indice, 1);

    return {
        sucesso: true,
        mensagem: "Livro removido com sucesso!"
    };
}

module.exports = {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
};

const express = require("express");

const {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
} = require("./funcoes");

const app = express();

app.use(express.json());

app.post("/livros", (req, res) => {

    const { id, titulo, autor, ano } = req.body;

    if (
        id === undefined ||
        !titulo ||
        !autor ||
        ano === undefined
    ) {
        return res.status(400).json({
            erro: "Todos os campos (id, titulo, autor e ano) são obrigatórios."
        });
    }

    const resultado = cadastrarLivro(id, titulo, autor, ano);

    if (!resultado.sucesso) {
        return res.status(400).json({
            erro: resultado.mensagem
        });
    }

    res.status(201).json(resultado);
});

app.get("/livros", (req, res) => {
    res.json(listarLivros());
});

app.get("/livros/:id", (req, res) => {

    const id = Number(req.params.id);

    const livro = buscarLivro(id);

    if (!livro) {
        return res.status(404).json({
            erro: "Livro não encontrado."
        });
    }

    res.json(livro);
});

app.delete("/livros/:id", (req, res) => {

    const id = Number(req.params.id);

    const resultado = removerLivro(id);

    if (!resultado.sucesso) {
        return res.status(404).json({
            erro: resultado.mensagem
        });
    }

    res.json(resultado);
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});

