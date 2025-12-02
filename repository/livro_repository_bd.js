const { Client } = require("pg");

const confCliente = {
    user: "postgres",
    password: "password",
    host:"localhost",
    port: 5432,
    database: "crud_produtos" 
}

async function listar() {
    //Instancia cliente
    const cliente = new Client(confCliente);
    //conectar
    await cliente.connect();
    //executar query
    const res = await cliente.query("SELECT * FROM livros ORDER BY id");
    const listaLivros = res.rows;
    //fechar a conexao
    await cliente.end();

    return listaLivros;
}

async function inserir(livro) {
    //Instancia cliente
    const cliente = new Client(confCliente);
    //conectar
    await cliente.connect();
    //executar query
    const sql = "INSERT INTO livros (nome, autor, editora, isbn, paginas, ano) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *";
    const values = [livro.nome, livro.autor, livro.editora, livro.isbn, livro.paginas, livro.ano];
    const res = await cliente.query(sql, values);
    const livroInserido = res.rows[0];
    //fechar a conexao
    await cliente.end();

    return livroInserido;
}

async function buscarPorId(id) {
    const cliente = new Client(confCliente);
    await cliente.connect();

    const sql = "SELECT * FROM livros WHERE id=$1";
    const result = await cliente.query(sql, [id]);

    await cliente.end();

    const livroEncontrado = result.rows[0];
    return (livroEncontrado);
}

async function atualizar(id, livro) {
    const sql = 'UPDATE livros set nome=$1, autor=$2, editora=$3, isbn=$4, paginas=$5, ano=$6 WHERE id=$7 RETURNING *'
    const values = [livro.nome, livro.autor, livro.editora, livro.isbn, livro.paginas, livro.ano, id];

    const cliente = new Client(confCliente);
    await cliente.connect();

    const result = await cliente.query(sql, values);

    await cliente.end();

    const produtoAtualizado = result.rows[0];
    return (produtoAtualizado);
}

async function deletar(id) {
    const sql = 'DELETE FROM livros WHERE id=$1 RETURNING *'
    const values = [id];

    const cliente = new Client(confCliente);
    await cliente.connect();

    const result = await cliente.query(sql, values);

    await cliente.end();

    const livroDeletado = result.rows[0];
    return (livroDeletado);
}

module.exports = {
    listar,
    inserir,
    buscarPorId,
    atualizar,
    deletar
}

