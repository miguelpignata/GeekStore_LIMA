const API_URL = 'http://localhost:3000'
const gridProdutos = document.getElementById('gridProdutos')
const statusCatalogo = document.getElementById('statusCatalogo')

function formatarMoeda(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })
}

function criarCardProduto(produto) {
    const card = document.createElement('article')
    card.className = 'card-produto'

    const img = document.createElement('img')
    img.src = produto.imagem_url
    img.alt = produto.nome

    const corpo = document.createElement('div')
    corpo.className = 'card-corpo'

    const meta = document.createElement('div')
    meta.className = 'card-meta'

    const categoria = document.createElement('span')
    categoria.textContent = produto.categoria

    const condicao = document.createElement('span')
    condicao.textContent = produto.condicao

    meta.appendChild(categoria)
    meta.appendChild(condicao)

    const titulo = document.createElement('h3')
    titulo.className = 'card-titulo'
    titulo.textContent = produto.destaque ? `★ ${produto.nome}` : produto.nome

    const descricao = document.createElement('p')
    descricao.className = 'card-descricao'
    descricao.textContent = produto.descricao

    const preco = document.createElement('p')
    preco.className = 'card-preco'
    preco.textContent = formatarMoeda(produto.preco)

    const estoque = document.createElement('span')
    estoque.className = 'card-estoque'
    estoque.textContent = `Marca: ${produto.marca} | Estoque: ${produto.quantidade}`

    corpo.appendChild(meta)
    corpo.appendChild(titulo)
    corpo.appendChild(descricao)
    corpo.appendChild(preco)
    corpo.appendChild(estoque)

    card.appendChild(img)
    card.appendChild(corpo)

    return card
}

async function carregarCatalogo() {
    try {
        const resposta = await fetch(`${API_URL}/listar`)

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`)
        }

        const produtos = await resposta.json()
        gridProdutos.innerHTML = ''

        if (!Array.isArray(produtos) || produtos.length === 0) {
            statusCatalogo.textContent = 'Nenhum produto disponível no catálogo no momento.'
            return
        }

        statusCatalogo.textContent = `${produtos.length} produto(s) encontrado(s)`

        produtos.forEach((produto) => {
            const card = criarCardProduto(produto)
            gridProdutos.appendChild(card)
        })
    } catch (erro) {
        console.error('Erro ao carregar catálogo:', erro)
        statusCatalogo.textContent = 'Não foi possível carregar os produtos. Verifique se a API está rodando.'
    }
}

document.addEventListener('DOMContentLoaded', carregarCatalogo)