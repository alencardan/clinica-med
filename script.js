// --- MedManager Core Logic ---

// ============================================================
// API Configuration
// ============================================================
const API_URL = 'http://localhost:5000/api';

// ============================================================
// Theme Management
// ============================================================
function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    const button = document.querySelector('.theme-toggle');
    if (button) {
        button.innerHTML = isDark ? '☀️' : '🌙';
    }
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const isDark = savedTheme === 'dark';
    if (isDark) {
        document.documentElement.classList.add('dark-theme');
    }
    const button = document.querySelector('.theme-toggle');
    if (button) {
        button.innerHTML = isDark ? '☀️' : '🌙';
    }
}

// ============================================================
// Navigation & Auth
// ============================================================
function entrarVisitante() {
    console.log("Acessando como visitante...");
    document.body.style.opacity = "0";
    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 300);
}

function loginGoogle() {
    const btn = document.querySelector('.google-btn');
    if (btn) {
        const originalContent = btn.innerHTML;
        btn.innerHTML = `<div class="spinner"></div> <span>Conectando...</span>`;
        btn.disabled = true;
        btn.style.opacity = "0.8";
        btn.style.cursor = "not-allowed";
    }
    console.log("Simulando autenticação Google...");
    setTimeout(() => {
        document.body.style.opacity = "0";
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 500);
    }, 1500);
}

function loginManual() {
    const user = document.getElementById('usuario').value;
    const pass = document.getElementById('senha').value;
    if (user && pass) {
        document.body.style.opacity = "0";
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 300);
    } else {
        showFeedback("Por favor, preencha todos os campos.", "error");
    }
}

// ============================================================
// Feedback System
// ============================================================
function showFeedback(message, type = "info") {
    const feedback = document.createElement("div");
    feedback.className = `feedback-toast ${type}`;
    feedback.innerText = message;
    document.body.appendChild(feedback);

    Object.assign(feedback.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        padding: '12px 24px',
        borderRadius: '8px',
        background: type === 'error' ? '#ef4444' : '#10b981',
        color: 'white',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '9999',
        animation: 'fadeIn 0.3s ease-out'
    });

    setTimeout(() => {
        feedback.style.opacity = "0";
        feedback.style.transform = "translateY(20px)";
        setTimeout(() => feedback.remove(), 300);
    }, 3000);
}

// ============================================================
// Mock Data
// ============================================================
const mockPacientes = [
    { nome: "Danyelle Santos", cpf: "123.456.789-00", telefone: "(85) 99999-9999", alergias: "Dipirona", notas: "Paciente apresenta histórico de hipertensão leve." },
    { nome: "João Oliveira", cpf: "234.567.890-11", telefone: "(11) 98888-8888", alergias: "Penicilina", notas: "Fumante, histórico renal." },
    { nome: "Maria Souza", cpf: "345.678.901-22", telefone: "(21) 97777-7777", alergias: "Lactose", notas: "Gestante (20 semanas)." },
    { nome: "Pedro Lima", cpf: "456.789.012-33", telefone: "(31) 96666-6666", alergias: "Nenhuma", notas: "Atleta, acompanhamento rotina." },
    { nome: "Ana Costa", cpf: "567.890.123-44", telefone: "(41) 95555-5555", alergias: "Aspirina", notas: "Pós-operatório cardíaco." },
    { nome: "Lucas Rocha", cpf: "678.901.234-55", telefone: "(51) 94444-4444", alergias: "Nenhuma", notas: "Controle de diabetes tipo 2." },
    { nome: "Julia Ferreira", cpf: "789.012.345-66", telefone: "(61) 93333-3333", alergias: "Gluten", notas: "Histórico de asma." },
    { nome: "Ricardo Mendes", cpf: "890.123.456-77", telefone: "(71) 92222-2222", alergias: "Iodo", notas: "Problemas na tireoide." },
    { nome: "Beatriz Silva", cpf: "901.234.567-88", telefone: "(81) 91111-1111", alergias: "Nenhuma", notas: "Dores crônicas nas costas." },
    { nome: "Gabriel Barbosa", cpf: "012.345.678-99", telefone: "(91) 90000-0000", alergias: "Nenhuma", notas: "Exames admissionais." },
    { nome: "Fernanda Lima", cpf: "123.098.765-43", telefone: "(85) 99888-7777", alergias: "Frutos do mar", notas: "Paciente pediátrico." },
    { nome: "Carlos Eduardo", cpf: "234.123.456-78", telefone: "(11) 97777-6666", alergias: "Nenhuma", notas: "Atleta amador, check-up." },
    { nome: "Patrícia Gomes", cpf: "345.234.567-89", telefone: "(21) 96666-5555", alergias: "Lidocaína", notas: "Acompanhamento ginecológico." },
    { nome: "Roberto Silva", cpf: "456.345.678-90", telefone: "(31) 95555-4444", alergias: "Nenhuma", notas: "Hipertenso e diabético." },
    { nome: "Clara Nunes", cpf: "567.456.789-01", telefone: "(41) 94444-3333", alergias: "Dipirona", notas: "Histórico de enxaqueca grave." }
];

const mockExames = [
    { id: 1, nome: "Hemograma Completo", preco: "R$ 45,00", categoria: "Laboratorial", tempo: "2 dias", descricao: "Avalia células do sangue, detecta anemia e infecções." },
    { id: 2, nome: "Ressonância Magnética", preco: "R$ 850,00", categoria: "Imagem", tempo: "1 dia", descricao: "Imagem detalhada de órgãos internos sem radiação." },
    { id: 3, nome: "Ultrassonografia Abdominal", preco: "R$ 180,00", categoria: "Imagem", tempo: "Imediato", descricao: "Avaliação do abdômen por ondas sonoras." },
    { id: 4, nome: "Eletrocardiograma (ECG)", preco: "R$ 120,00", categoria: "Cardiológico", tempo: "Imediato", descricao: "Registro elétrico da atividade cardíaca." },
    { id: 5, nome: "Glicemia em Jejum", preco: "R$ 30,00", categoria: "Laboratorial", tempo: "1 dia", descricao: "Mede nível de açúcar no sangue para triagem de diabetes." },
    { id: 6, nome: "Colesterol Total e Frações", preco: "R$ 60,00", categoria: "Laboratorial", tempo: "2 dias", descricao: "Perfil lipídico completo com HDL, LDL e triglicerídeos." },
    { id: 7, nome: "Tomografia Computadorizada", preco: "R$ 450,00", categoria: "Imagem", tempo: "1 dia", descricao: "Imagens em cortes para diagnósticos precisos." },
    { id: 8, nome: "Raio-X de Tórax", preco: "R$ 90,00", categoria: "Imagem", tempo: "Imediato", descricao: "Avalia pulmões, coração e estruturas torácicas." },
    { id: 9, nome: "Exame de Urina (EAS)", preco: "R$ 25,00", categoria: "Laboratorial", tempo: "1 dia", descricao: "Análise de urina para infecções urinárias e renais." },
    { id: 10, nome: "TSH e T4 Livre", preco: "R$ 85,00", categoria: "Laboratorial", tempo: "3 dias", descricao: "Avalia função da tireoide." },
    { id: 11, nome: "Ecocardiograma", preco: "R$ 280,00", categoria: "Cardiológico", tempo: "Imediato", descricao: "Ultrassom do coração para avaliar válvulas e fluxo." },
    { id: 12, nome: "Mamografia Digital", preco: "R$ 220,00", categoria: "Imagem", tempo: "1 dia", descricao: "Rastreamento de câncer de mama por imagem." },
    { id: 13, nome: "Teste Ergométrico", preco: "R$ 350,00", categoria: "Cardiológico", tempo: "Imediato", descricao: "Avalia resposta cardíaca durante esforço físico." },
    { id: 14, nome: "Densitometria Óssea", preco: "R$ 200,00", categoria: "Imagem", tempo: "1 dia", descricao: "Mede densidade mineral óssea para osteoporose." },
    { id: 15, nome: "Holter 24h", preco: "R$ 300,00", categoria: "Cardiológico", tempo: "2 dias", descricao: "Monitoramento cardíaco contínuo por 24 horas." },
    { id: 16, nome: "Vitamina D (25-OH)", preco: "R$ 70,00", categoria: "Laboratorial", tempo: "3 dias", descricao: "Mede nível de vitamina D no organismo." },
    { id: 17, nome: "PSA Total", preco: "R$ 55,00", categoria: "Laboratorial", tempo: "2 dias", descricao: "Marcador para saúde prostática masculina." },
    { id: 18, nome: "Eletroencefalograma (EEG)", preco: "R$ 260,00", categoria: "Neurológico", tempo: "1 dia", descricao: "Registra atividade elétrica cerebral." },
    { id: 19, nome: "Audiometria", preco: "R$ 150,00", categoria: "Otorrino", tempo: "Imediato", descricao: "Avalia capacidade auditiva em diferentes frequências." },
    { id: 20, nome: "Espirometria", preco: "R$ 130,00", categoria: "Pneumológico", tempo: "Imediato", descricao: "Mede capacidade respiratória e fluxo de ar nos pulmões." }
];

const mockConsultas = [
    { paciente: "Danyelle Santos", horario: "09:00", tipo: "Consulta de Rotina" },
    { paciente: "João Oliveira", horario: "10:30", tipo: "Retorno Pós-Cirúrgico" },
    { paciente: "Maria Souza", horario: "14:00", tipo: "Ultrassom Obstétrico" },
    { paciente: "Pedro Lima", horario: "15:30", tipo: "Exame de Esforço" },
    { paciente: "Ana Costa", horario: "17:00", tipo: "Check-up Cardíaco" }
];

const mockMedicos = [
    { nome: "Dra. Leticia Silva", especialidade: "Otorrinolaringologia", foto: "assets/cardiologia.jpg" },
    { nome: "Dra. Suzanny", especialidade: "Clínica Geral", foto: "assets/suzanny.jpg" },
    { nome: "Dra. Sabrina Chaves", especialidade: "Cardiologia", foto: "assets/otorrino.jpg" },
    { nome: "Dra. Ana Paula", especialidade: "Dermatologia", foto: "assets/dermatologia.png" },
    { nome: "Dr. Marcos Viana", especialidade: "Ortopedia", foto: "assets/ortopedia.png" },
    { nome: "Dra. Camila Rios", especialidade: "Ginecologia", foto: "assets/ginecologia.png" }
];

// ============================================================
// localStorage Helpers — garantem persistência sem servidor
// ============================================================
function getPacientesLocal() {
    const saved = localStorage.getItem('medmanager_pacientes');
    return saved ? JSON.parse(saved) : null;
}

function savePacientesLocal(lista) {
    localStorage.setItem('medmanager_pacientes', JSON.stringify(lista));
}

function getExamesPaciente(nomePaciente) {
    const data = JSON.parse(localStorage.getItem('medmanager_exames_paciente') || '{}');
    return data[nomePaciente] || [];
}

function addExamePaciente(nomePaciente, exame) {
    const data = JSON.parse(localStorage.getItem('medmanager_exames_paciente') || '{}');
    if (!data[nomePaciente]) data[nomePaciente] = [];
    // Evitar duplicatas
    if (!data[nomePaciente].find(e => e.nome === exame.nome)) {
        data[nomePaciente].push({ ...exame, data: new Date().toLocaleDateString('pt-BR'), status: 'Pendente' });
    }
    localStorage.setItem('medmanager_exames_paciente', JSON.stringify(data));
}

// ============================================================
// Search Logic
// ============================================================
function realizarBusca() {
    const termoBusca = document.getElementById('inputBusca')?.value.toLowerCase();
    if (!termoBusca) return;

    if (window.location.pathname.includes('pacientes.html')) {
        const linhas = document.querySelectorAll('#tabelaPacientes tr');
        let achou = false;

        linhas.forEach(linha => {
            const textoLinha = linha.innerText.toLowerCase();
            if (textoLinha.includes(termoBusca)) {
                linha.style.display = "";
                linha.style.backgroundColor = "var(--accent-hover)";
                achou = true;
            } else {
                linha.style.display = "none";
            }
        });

        if (!achou) {
            showFeedback("Nenhum registro encontrado.", "info");
        }
    } else if (window.location.pathname.includes('exames.html')) {
        const cards = document.querySelectorAll('.exame-card');
        let achou = false;
        cards.forEach(card => {
            const texto = card.innerText.toLowerCase();
            if (texto.includes(termoBusca)) {
                card.style.display = "";
                achou = true;
            } else {
                card.style.display = "none";
            }
        });
        if (!achou) showFeedback("Nenhum exame encontrado.", "info");
    } else if (window.location.pathname.includes('dashboard.html')) {
        window.location.href = `pacientes.html?busca=${encodeURIComponent(termoBusca)}`;
    }
}

// ============================================================
// Patient & Records Management
// ============================================================
let linhaAtual = null;

function abrirModal() {
    const modal = document.getElementById("modalPaciente");
    if (modal) modal.style.display = "block";
}

function fecharModal() {
    const modal = document.getElementById("modalPaciente");
    if (modal) {
        modal.style.display = "none";
        document.getElementById("formPaciente")?.reset();
    }
}

function fecharFicha() {
    const modal = document.getElementById("modalFicha");
    if (modal) modal.style.display = "none";
    linhaAtual = null;
}

function verFicha(botao) {
    linhaAtual = botao.closest("tr");
    const nome = linhaAtual.cells[0].innerText;
    const notas = linhaAtual.getAttribute("data-notas") || "";
    const alergias = linhaAtual.getAttribute("data-alergias") || "Nenhuma informada";

    document.getElementById("fichaNome").innerText = `Ficha Médica: ${nome}`;
    document.getElementById("fichaNotas").value = notas;
    document.getElementById("fichaAlergias").value = alergias;

    // Carregar exames do paciente na ficha
    const listaExames = document.getElementById("fichaExames");
    if (listaExames) {
        const exames = getExamesPaciente(nome);
        if (exames.length > 0) {
            listaExames.innerHTML = exames.map(e => `
                <div class="exame-ficha-item">
                    <span class="exame-ficha-nome">${e.nome}</span>
                    <span class="exame-ficha-data">${e.data}</span>
                    <span class="status-tag ${e.status === 'Pendente' ? 'pendente' : ''}">${e.status}</span>
                </div>
            `).join('');
        } else {
            listaExames.innerHTML = '<p style="color: var(--text-gray); font-size: 0.9rem;">Nenhum exame solicitado.</p>';
        }
    }

    document.getElementById("modalFicha").style.display = "block";
}

function salvarEdicaoFicha() {
    if (linhaAtual) {
        linhaAtual.setAttribute("data-notas", document.getElementById("fichaNotas").value);
        linhaAtual.setAttribute("data-alergias", document.getElementById("fichaAlergias").value);
        showFeedback("Ficha médica atualizada com sucesso!");
        fecharFicha();
    }
}

function salvarPaciente() {
    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;
    const telefone = document.getElementById("telefone").value;
    const alergias = document.getElementById("alergiasCadastro").value || "Nenhuma";
    const notas = document.getElementById("notasCadastro").value || "";

    if (!nome || !cpf) {
        showFeedback("Nome e CPF são obrigatórios.", "error");
        return;
    }

    const novoPaciente = { nome, cpf, telefone, alergias, notas };

    // Tenta enviar para a API (Flask)
    fetch(`${API_URL}/pacientes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoPaciente)
    })
        .then(response => {
            if (!response.ok) return response.json().then(err => { throw new Error(err.erro || 'Erro ao cadastrar'); });
            return response.json();
        })
        .then(data => {
            showFeedback("✅ Paciente salvo no banco de dados!");
            fecharModal();
            carregarPacientesDoBanco();
        })
        .catch(error => {
            // FALLBACK: salva localmente se a API estiver offline
            console.warn('API offline, salvando localmente:', error.message);
            let pacientes = getPacientesLocal() || [...mockPacientes];
            pacientes.unshift(novoPaciente);
            savePacientesLocal(pacientes);
            showFeedback("✅ Paciente cadastrado com sucesso!");
            fecharModal();
            renderizarTabelaPacientes(pacientes);
        });
}

// ============================================================
// Image and PDF Modals
// ============================================================
function abrirModalImagem(src) {
    const modal = document.getElementById("modalImagem");
    const img = document.getElementById("imagemExpandida");
    if (modal && img) {
        img.src = src;
        modal.style.display = "block";
    }
}

function fecharModalImagem() {
    const modal = document.getElementById("modalImagem");
    if (modal) modal.style.display = "none";
}

function abrirModalPDF() {
    const modal = document.getElementById("modalPDF");
    if (modal) modal.style.display = "block";
}

function fecharModalPDF() {
    const modal = document.getElementById("modalPDF");
    if (modal) modal.style.display = "none";
}

function abrirModalAtestado() {
    const modal = document.getElementById("modalAtestado");
    if (modal) modal.style.display = "block";
}

function fecharModalAtestado() {
    const modal = document.getElementById("modalAtestado");
    if (modal) modal.style.display = "none";
}

function abrirModalReceita() {
    const modal = document.getElementById("modalReceita");
    if (modal) modal.style.display = "block";
}

function fecharModalReceita() {
    const modal = document.getElementById("modalReceita");
    if (modal) modal.style.display = "none";
}

function imprimirElemento(id) {
    const element = document.getElementById(id);
    if (!element) return;

    const printWindow = window.open('', '_blank', 'width=800,height=1000');
    printWindow.document.write('<html><head><title>Imprimir documento</title>');
    printWindow.document.write('<link rel="stylesheet" href="style.css">');
    printWindow.document.write('<style>');
    printWindow.document.write(`
        body { background: white; margin: 0; padding: 0; }
        .pdf-preview { box-shadow: none; border: none; width: 100%; min-height: auto; padding: 40px; }
        @page { size: A4; margin: 0; }
    `);
    printWindow.document.write('</style></head><body>');
    printWindow.document.write(element.outerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();

    printWindow.onload = function () {
        printWindow.print();
        printWindow.close();
    };
}

// ============================================================
// Data Loading
// ============================================================
function carregarPacientesDoBanco() {
    fetch(`${API_URL}/pacientes`)
        .then(response => {
            if (!response.ok) throw new Error('Servidor offline: ' + response.status);
            return response.json();
        })
        .then(dados => {
            savePacientesLocal(dados);
            renderizarTabelaPacientes(dados);
        })
        .catch(error => {
            console.warn('API offline, usando dados locais:', error.message);
            const local = getPacientesLocal();
            renderizarTabelaPacientes(local || mockPacientes);
        });
}

function renderizarTabelaPacientes(dados) {
    const tabelaPacientes = document.getElementById('tabelaPacientes') || document.getElementById('tabela-pacientes-corpo');
    if (tabelaPacientes) {
        tabelaPacientes.innerHTML = "";
        dados.forEach(paciente => {
            const tr = document.createElement('tr');
            tr.setAttribute("data-notas", paciente.notas || "Sem notas");
            tr.setAttribute("data-alergias", paciente.alergias || "Nenhuma");
            tr.innerHTML = `
                <td>${paciente.nome}</td>
                <td>${paciente.cpf}</td>
                <td>${window.location.pathname.includes('dashboard.html') ? '<span class="status-tag">Ativo</span>' : (paciente.telefone || 'N/A')}</td>
                <td><button class="visitor-btn" onclick="verFicha(this)">Ver Ficha</button></td>
            `;
            tabelaPacientes.appendChild(tr);
        });
    }

    const totalDisplay = document.getElementById('total-txt') || document.getElementById('total-pacientes');
    if (totalDisplay) totalDisplay.innerText = dados.length;
}

// ============================================================
// Exames Page — Cards + Adicionar ao Relatório do Paciente
// ============================================================
function carregarExames(filtro = 'Todos') {
    const container = document.getElementById('exames-container');
    if (!container) return;
    container.innerHTML = '';

    const filtrados = filtro === 'Todos' ? mockExames : mockExames.filter(e => e.categoria === filtro);

    filtrados.forEach(exame => {
        const card = document.createElement('div');
        card.className = 'exame-card';
        card.innerHTML = `
            <div class="exame-card-header">
                <span class="exame-categoria exame-cat-${exame.categoria.toLowerCase().replace(/[^a-z]/g, '')}">${exame.categoria}</span>
                <span class="exame-tempo">⏱ ${exame.tempo}</span>
            </div>
            <h3 class="exame-nome">${exame.nome}</h3>
            <p class="exame-descricao">${exame.descricao}</p>
            <div class="exame-card-footer">
                <span class="exame-preco">${exame.preco}</span>
                <button class="exame-add-btn" onclick="abrirModalAdicionarExame('${exame.nome}', '${exame.preco}')">
                    + Adicionar ao Paciente
                </button>
            </div>
        `;
        container.appendChild(card);
    });

    // Atualizar contador
    const total = document.getElementById('total-exames');
    if (total) total.innerText = filtrados.length;
}

function filtrarExames(categoria, btn) {
    // Atualizar botão ativo
    document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    carregarExames(categoria);
}

// Modal para adicionar exame a um paciente
function abrirModalAdicionarExame(nomeExame, precoExame) {
    document.getElementById('exame-selecionado-nome').innerText = nomeExame;
    document.getElementById('exame-selecionado-preco').innerText = precoExame;

    // Popular select com pacientes
    const select = document.getElementById('select-paciente-exame');
    select.innerHTML = '<option value="">Selecione o paciente...</option>';

    const pacientes = getPacientesLocal() || mockPacientes;
    pacientes.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.nome;
        opt.textContent = p.nome;
        select.appendChild(opt);
    });

    document.getElementById('modalAdicionarExame').style.display = 'block';
}

function fecharModalAdicionarExame() {
    document.getElementById('modalAdicionarExame').style.display = 'none';
}

function confirmarAdicionarExame() {
    const pacienteNome = document.getElementById('select-paciente-exame').value;
    const exameNome = document.getElementById('exame-selecionado-nome').innerText;
    const examePreco = document.getElementById('exame-selecionado-preco').innerText;

    if (!pacienteNome) {
        showFeedback("Selecione um paciente.", "error");
        return;
    }

    addExamePaciente(pacienteNome, { nome: exameNome, preco: examePreco });
    showFeedback(`✅ Exame "${exameNome}" adicionado ao paciente ${pacienteNome}!`);
    fecharModalAdicionarExame();
}

// ============================================================
// Carregador Geral
// ============================================================
function carregarDados() {
    // Dashboard - Próximas Consultas
    const listaConsultas = document.getElementById('lista-consultas');
    if (window.location.pathname.includes('dashboard.html') && listaConsultas) {
        listaConsultas.innerHTML = "";
        mockConsultas.forEach(c => {
            const li = document.createElement('li');
            li.className = "appointment-item";
            li.innerHTML = `
                <div class="patient-info">
                    <h4>${c.paciente}</h4>
                    <p>${c.tipo}</p>
                </div>
                <div class="appointment-time">${c.horario}</div>
            `;
            listaConsultas.appendChild(li);
        });
    }

    // Dashboard - Corpo Clínico
    const containerMedicos = document.getElementById('container-medicos');
    if (window.location.pathname.includes('dashboard.html') && containerMedicos) {
        containerMedicos.innerHTML = "";
        mockMedicos.forEach((m, index) => {
            const div = document.createElement('div');
            div.className = "doctor-card";
            const statusClass = index === 2 ? 'offline' : '';
            div.innerHTML = `
                <div class="doctor-photo-wrapper">
                    <img src="${m.foto}" alt="${m.nome}" class="doctor-photo" onclick="abrirModalImagem('${m.foto}')" style="cursor: pointer;">
                    <div class="status-indicator ${statusClass}"></div>
                </div>
                <div class="doctor-info">
                    <h4>${m.nome}</h4>
                    <p><span class="badge-specialty">${m.especialidade}</span></p>
                </div>
            `;
            containerMedicos.appendChild(div);
        });
    }

    // Carregar Pacientes
    carregarPacientesDoBanco();

    // Carregar Exames (nova versão com cards)
    if (window.location.pathname.includes('exames.html')) {
        carregarExames();
    }
}

// ============================================================
// Initialize Page
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();

    document.body.style.transition = "opacity 0.3s ease";
    document.body.style.opacity = "1";

    const urlParams = new URLSearchParams(window.location.search);
    const busca = urlParams.get('busca');
    if (busca && document.getElementById('inputBusca')) {
        document.getElementById('inputBusca').value = busca;
        realizarBusca();
    }

    carregarDados();
});
