const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = 3000;

// Configuração do banco de dados
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'treinos_db',
  password: 'postgres',
  port: 5434,
});

// CORS Middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Rota principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API - Listar tipos
app.get('/api/tipos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tipo ORDER BY descricao');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar tipos' });
  }
});

// API - Listar treinos
app.get('/api/treinos', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT t.id, t.data_hora, t.descricao, t.tipo_id, tp.descricao as tipo_descricao
      FROM treino t
      INNER JOIN tipo tp ON t.tipo_id = tp.id
      ORDER BY t.data_hora DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar treinos' });
  }
});

// API - Buscar treino por ID
app.get('/api/treinos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM treino WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Treino não encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar treino' });
  }
});

// API - Criar treino
app.post('/api/treinos', async (req, res) => {
  try {
    const { data_hora, descricao, tipo_id } = req.body;
    
    if (!data_hora || !descricao || !tipo_id) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    const result = await pool.query(
      'INSERT INTO treino (data_hora, descricao, tipo_id) VALUES ($1, $2, $3) RETURNING *',
      [data_hora, descricao, tipo_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar treino' });
  }
});

// API - Atualizar treino
app.put('/api/treinos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data_hora, descricao, tipo_id } = req.body;

    if (!data_hora || !descricao || !tipo_id) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    const result = await pool.query(
      'UPDATE treino SET data_hora = $1, descricao = $2, tipo_id = $3 WHERE id = $4 RETURNING *',
      [data_hora, descricao, tipo_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Treino não encontrado' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar treino' });
  }
});

// API - Deletar treino
app.delete('/api/treinos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM treino WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Treino não encontrado' });
    }

    res.json({ message: 'Treino deletado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar treino' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});