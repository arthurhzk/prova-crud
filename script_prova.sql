-- DDL - Criação das tabelas

CREATE TABLE IF NOT EXISTS tipo (
    id SERIAL PRIMARY KEY,
    descricao VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS treino (
    id SERIAL PRIMARY KEY,
    data_hora TIMESTAMP NOT NULL,
    descricao TEXT NOT NULL,
    tipo_id INTEGER NOT NULL,
    FOREIGN KEY (tipo_id) REFERENCES tipo(id)
);

-- DML - Inserção de dados iniciais

INSERT INTO tipo (descricao) VALUES 
('Corrida'),
('Pedal'),
('Caminhada');