const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')

const app = express()
const porta = 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_geekstore'
})

con.connect((err) => {
    if (err) {
        console.error('Erro ao conectar no banco de dados:', err)
        return
    }
    console.log('Conectado ao Banco de dados (db_geekstore)')
})

app.get('/', (req, res) => {
    res.json({ mensagem: 'API geekstore funcionando' })
})

app.get('/listar', (req, res) => {
    const sql = 'SELECT * FROM produtos ORDER BY id DESC'

    con.query(sql, (err, results) => {
        if (err) {
            console.error(err)
            return res.status(500).json({ erro: 'Erro ao listar produtos' })
        }
        res.status(200).json(results)
    })
})

app.post('/cadastrar', (req, res) => {
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        destaque
    } = req.body

    if (!nome || !categoria || !descricao || !marca || preco === undefined || quantidade === undefined || !imagem_url || !condicao) {
        return res.status(400).json({ erro: 'Preencha todos os campos' })
    }

    const precoNumero = Number(preco)
    const qtdNumero = Number(quantidade)

    if (isNaN(precoNumero) || precoNumero < 0) {
        return res.status(400).json({ erro: 'O preço deve ser um número maior ou igual a zero' })
    }

    if (!Number.isInteger(qtdNumero) || qtdNumero < 0) {
        return res.status(400).json({ erro: 'A quantidade deve ser um número inteiro maior ou igual a zero' })
    }

    const dataLanc = data_lancamento ? data_lancamento : null
    const produtoDestaque = destaque ? 1 : 0

    const sql = `
        INSERT INTO produtos
        (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `

    const valores = [
        nome.trim(),
        categoria.trim(),
        descricao.trim(),
        marca.trim(),
        precoNumero,
        qtdNumero,
        imagem_url.trim(),
        dataLanc,
        condicao.trim(),
        produtoDestaque
    ]

    con.query(sql, valores, (err, results) => {
        if (err) {
            console.error(err)
            return res.status(500).json({ erro: 'Erro ao cadastrar produto' })
        }

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso',
            id: results.insertId
        })
    })
})

app.put('/atualizar/:id', (req, res) => {
    const { id } = req.params
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem_url,
        data_lancamento,
        condicao,
        destaque
    } = req.body

    if (!nome || !categoria || !descricao || !marca || preco === undefined || quantidade === undefined || !imagem_url || !condicao) {
        return res.status(400).json({ erro: 'Preencha todos os campos' })
    }

    const precoNumero = Number(preco)
    const qtdNumero = Number(quantidade)

    if (isNaN(precoNumero) || precoNumero < 0) {
        return res.status(400).json({ erro: 'O preço deve ser um número maior ou igual a zero' })
    }

    if (!Number.isInteger(qtdNumero) || qtdNumero < 0) {
        return res.status(400).json({ erro: 'A quantidade deve ser maior ou igual a zero' })
    }

    const dataLanc = data_lancamento ? data_lancamento : null
    const produtoDestaque = destaque ? 1 : 0

    const sql = `
        UPDATE produtos SET
            nome = ?,
            categoria = ?,
            descricao = ?,
            marca = ?,
            preco = ?,
            quantidade = ?,
            imagem_url = ?,
            data_lancamento = ?,
            condicao = ?,
            destaque = ?
        WHERE id = ?
    `

    const valores = [
        nome.trim(),
        categoria.trim(),
        descricao.trim(),
        marca.trim(),
        precoNumero,
        qtdNumero,
        imagem_url.trim(),
        dataLanc,
        condicao.trim(),
        produtoDestaque,
        id
    ]

    con.query(sql, valores, (err, results) => {
        if (err) {
            console.error(err)
            return res.status(500).json({ erro: 'Erro ao atualizar produto' })
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado' })
        }

        res.status(200).json({ mensagem: 'Produto atualizado com sucesso' })
    })
})

app.delete('/deletar/:id', (req, res) => {
    const { id } = req.params
    const sql = 'DELETE FROM produtos WHERE id = ?'

    con.query(sql, [id], (err, results) => {
        if (err) {
            console.error(err)
            return res.status(500).json({ erro: 'Erro ao excluir produto' })
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado' })
        }

        res.status(200).json({ mensagem: 'Produto excluído com sucesso' })
    })
})

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`)
})