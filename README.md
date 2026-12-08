# GeekStore

### Prova de LIMA - Semestre 2 

## Contextualização

A GeekStore é uma loja especializada na venda de periféricos (como teclados, mouses, headsets, mousepads, microfones e acessórios relacionados). O sistema substitui o controle manual em planilhas por uma aplicação web integrada a um banco de dados relacional, permitindo exibir o catálogo de produtos na página inicial e gerenciar cadastros, consultas, edições e exclusões no painel administrativo. O projeto foi realizado durante as aulas do 2° Semestre do SENAI de Desenvolvimento de Sistemas, visando obtenção de nota. 

## Wireframe

Esboço dos layout das páginas do HTML (feito com draw.io)

### Página Inicial
![Wireframe Página Inicial](./Documentação/wireframe_index.webp)

### Página Admistrador   
![Wireframe Admistrador](./Documentação/wireframe_adm.webp)

## Banco de dados

```sql
DROP DATABASE IF EXISTS db_geekstore;
CREATE DATABASE db_geekstore;
USE db_geekstore;

CREATE TABLE produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE NULL,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque) VALUES
('Mouse Gamer RGB', 'Periférico Gamer', 'Mouse de alta qualidade para jogos FPS e pegada Claw', 'logitech', 249.99, 8, 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcStpHfRXP7hYgLuWGb4miNEXou5vyGv93f82zNyPNFME0dZ2gJZ2MWxIPQlaTN0xAT5oigvw9Teo-bggLnrjg3sU6qQ2ZduNPvYf0LF3ONx0NW46pgmSdkK0vulHw6RNQ7HNpxN8YDk&usqp=CAc', '2024-01-10', 'novo', TRUE),
('Teclado Mecânico RGB', 'Periférico Gamer', 'Teclado mecânico com switches red, iluminação RGB e layout ABNT2', 'Redragon', 289.90, 12, 'https://m.media-amazon.com/images/I/71kr3WAj1FL._AC_SL1500_.jpg', '2024-03-15', 'novo', TRUE),
('Headset Gamer 7.1', 'Periférico Gamer', 'Headset com áudio surround 7.1, microfone ajustável e almofadas confortáveis', 'HyperX', 349.90, 7, 'https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SL1500_.jpg', '2024-02-20', 'novo', TRUE),
('Mousepad Gamer XL', 'Acessório Gamer', 'Mousepad de tamanho extra grande com superfície otimizada para movimentos precisos', 'Logitech', 89.90, 20, 'https://m.media-amazon.com/images/I/71p7j2QJYVL._AC_SL1500_.jpg', '2024-05-10', 'novo', FALSE),
('Webcam Full HD 1080p', 'Periférico', 'Webcam com resolução Full HD, microfone integrado e ajuste automático de iluminação', 'Logitech', 299.90, 5, 'https://m.media-amazon.com/images/I/71iNwni9TsL._AC_SL1500_.jpg', '2024-04-05', 'novo', TRUE);
```

## Como testar

1. **Banco de dados:** Abra o **XAMPP Control Panel**, inicie o **MySQL**, abra o **MySQL Workbench** e execute o arquivo `BackEnd/schema.sql` para criar o banco, a tabela e os registros iniciais.
2. **Dependências e API:** No terminal do VS Code, acesse a pasta `BackEnd`, instale os pacotes com `npm install` e inicie o servidor com `npm run dev` em `http://localhost:3000`.
3. **Rotas e Front-end:**  Abra `FrontEnd/index.html` para conferir o catálogo e acesse `FrontEnd/admin.html` para buscar, cadastrar, editar e excluir produtos verificando a persistência após atualizar a página (`F5`).

## Tecnologias utilizadas

- **Front-end:** HTML, CSS e JavaScript;
- **Back-end:** Node.js, Express, Cors e MySQL2;
- **Banco de dados:** MySQL / MariaDB (XAMPP e MySQL Workbench 8.0 CE);
- **Ambiente e testes:** VS Code e Thunder Client.
