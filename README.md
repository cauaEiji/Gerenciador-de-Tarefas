# Projeto - Gerenciador de Tarefas

Aplicacao web para cadastro e gerenciamento de tarefas, construida com **Node.js**, **Express**, **Handlebars** e **MySQL**.

O sistema permite criar, visualizar, editar e remover tarefas (CRUD completo), cada uma com um nome e uma descricao de atribuicao.

## Funcionalidades

- Cadastrar novas tarefas (nome + atribuicao)
- Listar todas as tarefas cadastradas
- Visualizar detalhes de uma tarefa
- Editar tarefas existentes
- Remover tarefas

## Tecnologias

- [Node.js](https://nodejs.org/)
- [Express 5](https://expressjs.com/)
- [Express Handlebars](https://www.npmjs.com/package/express-handlebars) (template engine)
- [MySQL](https://www.mysql.com/)

## Pre-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- [MySQL](https://www.mysql.com/) instalado e rodando

## Instalacao

1. Clone o repositorio:

```bash
git clone https://github.com/cauaEiji/projeto.git
cd projeto
```

2. Instale as dependencias:

```bash
npm install
```

3. Crie o banco de dados e a tabela no MySQL:

```sql
CREATE DATABASE projeto;

USE projeto;

CREATE TABLE `tabela-projeto` (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  assignament VARCHAR(255) NOT NULL
);
```

4. Configure a conexao com o banco de dados no arquivo `db/conn.js` caso necessario (usuario, senha, host):

```js
const pool = mysql.createPool({
    connectionLimit: 10,
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'projeto'
})
```

5. Inicie a aplicacao:

```bash
npm start
```

6. Acesse no navegador: [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto

```
projeto/
├── db/
│   └── conn.js              # Conexao com o MySQL
├── public/
│   └── css/
│       └── styles.css        # Estilos da aplicacao
├── views/
│   ├── layouts/
│   │   └── main.handlebars   # Layout principal
│   ├── home.handlebars       # Pagina de cadastro
│   ├── assignaments.handlebars # Lista de tarefas
│   ├── assignament.handlebars  # Detalhes da tarefa
│   └── editassignament.handlebars # Edicao de tarefa
├── index.js                  # Arquivo principal da aplicacao
├── package.json
└── README.md
```
