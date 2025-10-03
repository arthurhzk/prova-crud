// Carregar tipos ao iniciar a página
document.addEventListener('DOMContentLoaded', () => {
    carregarTipos();
});

// Navegação
function mostrarHome() {
    document.getElementById('home-section').style.display = 'block';
    document.getElementById('treinos-section').style.display = 'none';
}

function mostrarTreinos() {
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('treinos-section').style.display = 'block';
    carregarTipos();
    carregarTreinos();
}

// Carregar tipos de treino
async function carregarTipos() {
    try {
        const response = await fetch('http://localhost:3000/api/tipos');
        const tipos = await response.json();
        
        const select = document.getElementById('tipo');
        select.innerHTML = '<option value="">Selecione...</option>';
        
        tipos.forEach(tipo => {
            const option = document.createElement('option');
            option.value = tipo.id;
            option.textContent = tipo.descricao;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Erro ao carregar tipos:', error);
        alert('Erro ao carregar tipos de treino. Verifique se o servidor está rodando.');
    }
}

// Carregar treinos
async function carregarTreinos() {
    try {
        const response = await fetch('http://localhost:3000/api/treinos');
        const treinos = await response.json();
        
        const tbody = document.getElementById('treinos-body');
        tbody.innerHTML = '';
        
        if (treinos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Nenhum treino cadastrado</td></tr>';
            return;
        }
        
        treinos.forEach(treino => {
            const tr = document.createElement('tr');
            
            const dataHora = new Date(treino.data_hora).toLocaleString('pt-BR');
            
            tr.innerHTML = `
                <td>${dataHora}</td>
                <td>${treino.tipo_descricao}</td>
                <td>${treino.descricao}</td>
                <td>
                    <button class="btn-editar" onclick="editarTreino(${treino.id})">Editar</button>
                    <button class="btn-excluir" onclick="excluirTreino(${treino.id})">Excluir</button>
                </td>
            `;
            
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Erro ao carregar treinos:', error);
        alert('Erro ao carregar treinos. Verifique se o servidor está rodando.');
    }
}

// Submeter formulário
document.getElementById('treino-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('treino-id').value;
    const dataHora = document.getElementById('data-hora').value;
    const descricao = document.getElementById('descricao').value;
    const tipoId = document.getElementById('tipo').value;
    
    if (!dataHora || !descricao || !tipoId) {
        alert('Todos os campos são obrigatórios!');
        return;
    }
    
    const treino = {
        data_hora: dataHora,
        descricao: descricao,
        tipo_id: parseInt(tipoId)
    };
    
    try {
        let response;
        if (id) {
            response = await fetch(`http://localhost:3000/api/treinos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(treino)
            });
        } else {
            response = await fetch('http://localhost:3000/api/treinos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(treino)
            });
        }
        
        if (response.ok) {
            alert(id ? 'Treino atualizado com sucesso!' : 'Treino cadastrado com sucesso!');
            limparFormulario();
            carregarTreinos();
        } else {
            const error = await response.json();
            alert('Erro: ' + error.error);
        }
    } catch (error) {
        console.error('Erro ao salvar treino:', error);
        alert('Erro ao salvar treino. Verifique se o servidor está rodando.');
    }
});

// Editar treino
async function editarTreino(id) {
    try {
        const response = await fetch(`http://localhost:3000/api/treinos/${id}`);
        const treino = await response.json();
        
        document.getElementById('treino-id').value = treino.id;
        
        const dataHora = new Date(treino.data_hora);
        const dataHoraLocal = new Date(dataHora.getTime() - dataHora.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, 16);
        document.getElementById('data-hora').value = dataHoraLocal;
        
        document.getElementById('descricao').value = treino.descricao;
        document.getElementById('tipo').value = treino.tipo_id;
        
        document.getElementById('btn-salvar').textContent = 'Atualizar';
        
        // Scroll para o formulário
        document.getElementById('treino-form').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Erro ao buscar treino:', error);
        alert('Erro ao carregar dados do treino');
    }
}

// Excluir treino
async function excluirTreino(id) {
    if (!confirm('Deseja realmente excluir este treino?')) {
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:3000/api/treinos/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Treino excluído com sucesso!');
            carregarTreinos();
        } else {
            alert('Erro ao excluir treino');
        }
    } catch (error) {
        console.error('Erro ao excluir treino:', error);
        alert('Erro ao excluir treino. Verifique se o servidor está rodando.');
    }
}

// Limpar formulário
function limparFormulario() {
    document.getElementById('treino-form').reset();
    document.getElementById('treino-id').value = '';
    document.getElementById('btn-salvar').textContent = 'Salvar';
}