const API_URL = 'http://localhost:3000'

const corpoTabela = document.getElementById('corpoTabela')
const mensagemVazia = document.getElementById('mensagemVazia')
const mensagemFeedback = document.getElementById('mensagemFeedback')
const campoBusca = document.getElementById('campoBusca')
const btnNovoProduto = document.getElementById('btnNovoProduto')
const modalProduto = document.getElementById('modalProduto')
const formProduto = document.getElementById('formProduto')
const btnCancelar = document.getElementById('btnCancelar')
const tituloModal = document.getElementById('tituloModal')

let produtosCache = []
let produtoEditandoId = null

function mostrarFeedback(texto, tipo) {
    mensagemFeedback.textContent = texto
    mensagemFeedback.className = `feedback ${tipo}`
    mensagemFeedback.hidden = false
}

function esconderFeedback() {
    mensagemFeedback.textContent = ''
    mensagemFeedback.hidden = true
}

function formatarMoeda(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })
}

function formatarDataInput(dataIso) {
    if (!dataIso) return ''
    return String(dataIso).slice(0, 10)
}

function abrirModalCadastro() {
    produtoEditandoId = null
    tituloModal.textContent = 'Cadastrar Produto'
    formProduto.reset()
    modalProduto.showModal()
}

function abrirModalEdicao(produto) {
    produtoEditandoId = produto.id
    tituloModal.textContent = `Editar Produto #${produto.id}`
    formProduto.reset()

    document.getElementById('nome').value = produto.nome || ''
    document.getElementById('categoria').value = produto.categoria || ''
    document.getElementById('descricao').value = produto.descricao || ''
    document.getElementById('marca').value = produto.marca || ''
    document.getElementById('preco').value = produto.preco ?? ''
    document.getElementById('quantidade').value = produto.quantidade ?? ''
    document.getElementById('imagem_url').value = produto.imagem_url || ''
    document.getElementById('data_lancamento').value = formatarDataInput(produto.data_lancamento)
    document.getElementById('destaque').checked = Boolean(produto.destaque)

    const radioCondicao = formProduto.querySelector(`input[name="condicao"][value="${produto.condicao}"]`)
    if (radioCondicao) {
        radioCondicao.checked = true
    }

    modalProduto.showModal()
}

function fecharModal() {
    modalProduto.close()
    formProduto.reset()
    produtoEditandoId = null
}

function criarLinhaProduto(produto) {
    const tr = document.createElement('tr')

    const tdId = document.createElement('td')
    tdId.textContent = produto.id

    const tdImg = document.createElement('td')
    const img = document.createElement('img')
    img.src = produto.imagem_url
    img.alt = produto.nome
    img.className = 'mini-img'
    tdImg.appendChild(img)

    const tdNome = document.createElement('td')
    tdNome.textContent = produto.nome

    const tdCategoria = document.createElement('td')
    tdCategoria.textContent = produto.categoria

    const tdMarca = document.createElement('td')
    tdMarca.textContent = produto.marca

    const tdPreco = document.createElement('td')
    tdPreco.textContent = formatarMoeda(produto.preco)

    const tdQtd = document.createElement('td')
    tdQtd.textContent = produto.quantidade

    const tdCondicao = document.createElement('td')
    tdCondicao.textContent = produto.condicao

    const tdDestaque = document.createElement('td')
    tdDestaque.textContent = produto.destaque ? 'Sim' : 'Não'

    const tdAcoes = document.createElement('td')
    const divAcoes = document.createElement('div')
    divAcoes.className = 'acoes-td'

    const btnEditar = document.createElement('button')
    btnEditar.type = 'button'
    btnEditar.className = 'btn-editar'
    btnEditar.textContent = 'Editar'
    btnEditar.addEventListener('click', () => abrirModalEdicao(produto))

    const btnExcluir = document.createElement('button')
    btnExcluir.type = 'button'
    btnExcluir.className = 'btn-excluir'
    btnExcluir.textContent = 'Excluir'
    btnExcluir.addEventListener('click', () => excluirProduto(produto))

    divAcoes.appendChild(btnEditar)
    divAcoes.appendChild(btnExcluir)
    tdAcoes.appendChild(divAcoes)

    tr.appendChild(tdId)
    tr.appendChild(tdImg)
    tr.appendChild(tdNome)
    tr.appendChild(tdCategoria)
    tr.appendChild(tdMarca)
    tr.appendChild(tdPreco)
    tr.appendChild(tdQtd)
    tr.appendChild(tdCondicao)
    tr.appendChild(tdDestaque)
    tr.appendChild(tdAcoes)

    return tr
}

function renderizarTabela(lista) {
    corpoTabela.innerHTML = ''

    if (!Array.isArray(lista) || lista.length === 0) {
        mensagemVazia.hidden = false
        return
    }

    mensagemVazia.hidden = true
    lista.forEach((produto) => {
        corpoTabela.appendChild(criarLinhaProduto(produto))
    })
}

function filtrarProdutos() {
    const termo = campoBusca.value.trim().toLowerCase()

    if (!termo) {
        renderizarTabela(produtosCache)
        return
    }

    const filtrados = produtosCache.filter((produto) =>
        String(produto.nome || '').toLowerCase().includes(termo)
    )

    renderizarTabela(filtrados)
}

async function carregarProdutos() {
    try {
        const resposta = await fetch(`${API_URL}/listar`)

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`)
        }

        const dados = await resposta.json()
        produtosCache = Array.isArray(dados) ? dados : []
        filtrarProdutos()
    } catch (erro) {
        console.error('Erro ao buscar produtos:', erro)
        produtosCache = []
        renderizarTabela([])
        mostrarFeedback('Erro ao carregar produtos da API.', 'erro')
    }
}

function obterDadosFormulario() {
    const condicaoMarcada = formProduto.querySelector('input[name="condicao"]:checked')

    return {
        nome: document.getElementById('nome').value.trim(),
        categoria: document.getElementById('categoria').value,
        descricao: document.getElementById('descricao').value.trim(),
        marca: document.getElementById('marca').value.trim(),
        preco: Number(document.getElementById('preco').value),
        quantidade: Number(document.getElementById('quantidade').value),
        imagem_url: document.getElementById('imagem_url').value.trim(),
        data_lancamento: document.getElementById('data_lancamento').value || null,
        condicao: condicaoMarcada ? condicaoMarcada.value : '',
        destaque: document.getElementById('destaque').checked
    }
}

function validarDadosProduto(dados) {
    if (!dados.nome || !dados.categoria || !dados.descricao || !dados.marca || !dados.imagem_url || !dados.condicao) {
        return 'Preencha todos os campos obrigatórios.'
    }

    if (Number.isNaN(dados.preco) || dados.preco < 0) {
        return 'O preço deve ser um valor maior ou igual a zero.'
    }

    if (!Number.isInteger(dados.quantidade) || dados.quantidade < 0) {
        return 'A quantidade em estoque deve ser um número inteiro maior ou igual a zero.'
    }

    return null
}

async function salvarProduto(evento) {
    evento.preventDefault()
    esconderFeedback()

    const dados = obterDadosFormulario()
    const erroValidacao = validarDadosProduto(dados)

    if (erroValidacao) {
        mostrarFeedback(erroValidacao, 'erro')
        return
    }

    const emEdicao = produtoEditandoId !== null
    const url = emEdicao
        ? `${API_URL}/atualizar/${produtoEditandoId}`
        : `${API_URL}/cadastrar`
    const metodo = emEdicao ? 'PUT' : 'POST'

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        })

        const corpo = await resposta.json().catch(() => ({}))

        if (!resposta.ok) {
            throw new Error(corpo.erro || 'Falha ao salvar produto.')
        }

        fecharModal()
        await carregarProdutos()
        mostrarFeedback(
            corpo.mensagem || (emEdicao ? 'Produto atualizado com sucesso!' : 'Produto cadastrado com sucesso!'),
            'sucesso'
        )
    } catch (erro) {
        console.error('Erro ao salvar produto:', erro)
        mostrarFeedback(erro.message || 'Erro ao comunicar com a API.', 'erro')
    }
}

async function excluirProduto(produto) {
    esconderFeedback()

    const confirmou = window.confirm(`Deseja realmente excluir o produto "${produto.nome}"?`)
    if (!confirmou) return

    try {
        const resposta = await fetch(`${API_URL}/deletar/${produto.id}`, {
            method: 'DELETE'
        })

        const corpo = await resposta.json().catch(() => ({}))

        if (!resposta.ok) {
            throw new Error(corpo.erro || 'Falha ao excluir produto.')
        }

        await carregarProdutos()
        mostrarFeedback(corpo.mensagem || 'Produto excluído com sucesso!', 'sucesso')
    } catch (erro) {
        console.error('Erro ao excluir produto:', erro)
        mostrarFeedback(erro.message || 'Erro ao excluir produto.', 'erro')
    }
}

btnNovoProduto.addEventListener('click', abrirModalCadastro)
btnCancelar.addEventListener('click', fecharModal)
formProduto.addEventListener('submit', salvarProduto)
campoBusca.addEventListener('input', filtrarProdutos)

document.addEventListener('DOMContentLoaded', carregarProdutos)