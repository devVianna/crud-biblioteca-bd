const livroRepositoryBd = require("../repository/livro_repository_bd")

async function listar() {
    return await livroRepositoryBd.listar();
}

async function inserir(livro) {
    //Validar se livro tem nome e preço
    if(livro && livro.nome && livro.autor){
        return await livroRepositoryBd.inserir(livro);
    }
    else {
        //Erro
        throw { id: 400, msg: "Livro sem dados corretos"};
    }


}

async function buscarPorId(id) {
    let livro = await livroRepositoryBd.buscarPorId(id);
    if(livro) {
        return livro;
    }
    else {
        throw { id: 404, msg: "Livro não encontrado!"};
    }
}
async function atualizar(id, livro) {
    if(livro && livro.nome && livro.autor) {
        const produtoAtualizado = await livroRepositoryBd.atualizar(id, livro);
        if(produtoAtualizado) {
            return produtoAtualizado;
        }        
        else {
            throw {id:404, msg: "Livro não encontrado"};
        }
    }
    else {
        throw {id:400, msg: "Livro sem dados corretos"};
    }
}

async function deletar(id) {
    let livro = await livroRepositoryBd.deletar(id);
    if(livro) {
        return livro;
    }
    else {
        throw { id: 404, msg: "Livro não encontrado!" }
    }
}

module.exports = {
    listar,
    inserir,
    buscarPorId,
    atualizar,
    deletar
}