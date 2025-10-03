# Sistema de Registro de Treinos Esportivos

CRUD completo para registro de treinos esportivos desenvolvido com Node.js, Express e PostgreSQL.

## Estrutura do Projeto

```
projeto/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── docker-compose.yml
├── package.json
├── script_prova.sql
├── server.js
└── README.md
```

## Requisitos

- Node.js (versão 14 ou superior)
- Docker e Docker Compose
- npm

## Instalação e Execução

### 1. Subir o banco de dados com Docker

```bash
docker-compose up -d
```

Isso irá criar um container PostgreSQL e executar automaticamente o script `script_prova.sql` que cria as tabelas e insere os dados iniciais.

### 2. Instalar dependências do Node.js

```bash
npm install
```

### 3. Iniciar o servidor

```bash
npm start
```

Rodar comando: docker exec -it postgres_treinos psql -U postgres -d treinos_db -f /docker-entrypoint-initdb.d/script_prova.sql
O servidor estará disponível em: http://localhost:3000

## Funcionalidades

- **Menu de Navegação**: Home e Treinos
- **CRUD Completo**:
  - Create (Criar novo treino)
  - Read (Listar e visualizar treinos)
  - Update (Editar treino existente)
  - Delete (Excluir treino)
- **Validação**: Todos os campos são obrigatórios
- **Estilização CSS**: Interface simples e funcional

## Tecnologias Utilizadas

- **Backend**: Node.js com Express
- **Banco de Dados**: PostgreSQL
- **Frontend**: HTML, CSS e JavaScript Vanilla
- **Containerização**: Docker

## Estrutura do Banco de Dados

### Tabela: tipo
- id (SERIAL PRIMARY KEY)
- descricao (VARCHAR)

**Dados iniciais**: Corrida, Pedal, Caminhada

### Tabela: treino
- id (SERIAL PRIMARY KEY)
- data_hora (TIMESTAMP)
- descricao (TEXT)
- tipo_id (INTEGER - FK para tipo)

## API Endpoints

- `GET /api/tipos` - Lista todos os tipos de treino
- `GET /api/treinos` - Lista todos os treinos
- `GET /api/treinos/:id` - Busca um treino específico
- `POST /api/treinos` - Cria um novo treino
- `PUT /api/treinos/:id` - Atualiza um treino
- `DELETE /api/treinos/:id` - Exclui um treino

## Parar o Projeto

Para parar o servidor Node.js, pressione `Ctrl+C` no terminal.

Para parar o container Docker:

```bash
docker-compose down
```