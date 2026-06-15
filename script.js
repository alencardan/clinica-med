// --- MedManager Core Logic ---

// Theme Management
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

// Navigation & Auth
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

// Feedback System
function showFeedback(message, type = "info") {
    const feedback = document.createElement("div");
    feedback.className = `feedback-toast ${type}`;
    feedback.innerText = message;
    document.body.appendChild(feedback);

    // Simple styling for feedback toast if not in CSS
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

// --- Mock Data ---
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
    { nome: "Hemograma Completo", preco: "R$ 45,00" },
    { nome: "Ressonância Magnética", preco: "R$ 850,00" },
    { nome: "Ultrassonografia Abdominal", preco: "R$ 180,00" },
    { nome: "Eletrocardiograma (ECG)", preco: "R$ 120,00" },
    { nome: "Glicemia em Jejum", preco: "R$ 30,00" },
    { nome: "Colesterol Total e Frações", preco: "R$ 60,00" },
    { nome: "Tomografia Computadorizada", preco: "R$ 450,00" },
    { nome: "Raio-X de Tórax", preco: "R$ 90,00" },
    { nome: "Exame de Urina (EAS)", preco: "R$ 25,00" },
    { nome: "TSH e T4 Livre", preco: "R$ 85,00" }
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

// --- Search Logic ---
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
    } else if (window.location.pathname.includes('dashboard.html')) {
        window.location.href = `pacientes.html?busca=${encodeURIComponent(termoBusca)}`;
    }
}

// --- Patient & Records Management ---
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
    const alergias = document.getElementById("alergiasCadastro").value;
    const notas = document.getElementById("notasCadastro").value;

    const tabela = document.getElementById("tabelaPacientes");
    if (!tabela) return;

    const novaLinha = tabela.insertRow();
    novaLinha.setAttribute("data-notas", notas);
    novaLinha.setAttribute("data-alergias", alergias);

    novaLinha.innerHTML = `
        <td>${nome}</td>
        <td>${cpf}</td>
        <td>${telefone}</td>
        <td><button class="visitor-btn" onclick="verFicha(this)">Ver Ficha</button></td>
    `;

    showFeedback("Paciente cadastrado com sucesso!");
    fecharModal();
}

// --- Image and PDF Modals ---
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

    // Aguarda o carregamento do CSS antes de imprimir
    printWindow.onload = function () {
        printWindow.print();
        printWindow.close();
    };
}

// --- Data Loading ---
function carregarPacientesDoBanco() {
    // Tenta primeiro o caminho relativo (se o HTML estiver no Tomcat)
    fetch('listarPacientes')
        .then(response => {
            if (!response.ok) throw new Error('Falha no servidor: ' + response.status);
            return response.json();
        })
        .then(dados => {
            renderizarTabelaPacientes(dados);
        })
        .catch(error => {
            console.error('Erro ao carregar pacientes:', error);
            // Fallback ou mensagem informativa sobre o Tomcat
            showFeedback("Erro de conexão. Verifique se o Tomcat está rodando no Eclipse.", "error");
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
            const statusClass = index === 2 ? 'offline' : ''; // Just for variety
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

    // Carregar Pacientes do Banco (Novo)
    carregarPacientesDoBanco();

    // Carregar Exames (Mock ainda)
    const tabelaExames = document.querySelector('.data-table tbody');
    if (window.location.pathname.includes('exames.html') && tabelaExames) {
        tabelaExames.innerHTML = "";
        mockExames.forEach(ex => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${ex.nome}</td>
                <td>${ex.preco}</td>
                <td><button class="visitor-btn">Editar</button></td>
            `;
            tabelaExames.appendChild(tr);
        });
    }
}

// --- Initialize Page ---
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();

    // Add fade-in effect to body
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

function carregarPacientesDoBanco() {
    // Ele faz o pedido para o endereço que criamos no Servlet
    fetch('listarPacientes')
        .then(response => response.json())
        .then(pacientes => {
            // Procura a sua tabela no HTML para colocar os nomes lá
            const tabelaCorpo = document.getElementById('corpo-tabela');
            tabelaCorpo.innerHTML = ""; // Limpa os nomes fakes que estavam lá

            pacientes.forEach(p => {
                // Monta a linha da tabela usando o SEU design (classes CSS) [6]
                tabelaCorpo.innerHTML += `
                    <tr>
                        <td>${p.nome}</td>
                        <td>${p.cpf}</td>
                        <td><span class="status-tag">Ativo</span></td>
                        <td><button class="edit-link">Ver Ficha</button></td>
                    </tr>
                `;
            });
            // Atualiza o total de pacientes no seu card de relatório [6, 7]
            document.getElementById('total-txt').innerText = pacientes.length;
        })
        .catch(erro => console.error("Erro ao carregar dados:", erro));
}

// Isso faz os nomes aparecerem assim que você entrar no dashboard
if (window.location.pathname.includes("dashboard.html")) {
    window.onload = carregarPacientesDoBanco;
}

function carregarPacientes() {
    // Agora ele lê o arquivo que o Java criou
    fetch('pacientes.json')
        .then(response => response.json())
        .then(dados => {
            // Preenche o total de pacientes no dashboard [3]
            const totalElement = document.getElementById('total-pacientes');
            if(totalElement) totalElement.innerText = dados.length;

            const tabelaCorpo = document.getElementById('corpo-tabela');
            if(tabelaCorpo) {
                tabelaCorpo.innerHTML = "";
                dados.forEach(p => {
                    tabelaCorpo.innerHTML += `
                        <tr>
                            <td>${p.nome}</td>
                            <td>${p.cpf}</td>
                            <td><span class="status-tag">Ativo</span></td>
                            <td><button class="edit-link">Ver Ficha</button></td>
                        </tr>`;
                });
            }
        })
        .catch(erro => console.error("Ainda não há dados para carregar. Rode o Java primeiro!"));
}
function carregarDadosDoPlanoB() {
    // Ele vai ler o arquivo que você acabou de ver que o Java criou
    fetch('pacientes.json')
        .then(response => response.json())
        .then(pacientes => {
            // 1. Atualiza o Total de Pacientes no card que você mandou
            const totalCard = document.getElementById('total-pacientes');
            if (totalCard) {
                totalCard.innerText = pacientes.length;
            }

            // 2. Coloca os nomes na lista de consultas ou em uma tabela
            const lista = document.getElementById('lista-consultas');
            if (lista) {
                lista.innerHTML = ""; // Limpa o "Carregando..."
                pacientes.forEach(p => {
                    lista.innerHTML += `
                        <li class="appointment-item">
                            <div class="appointment-info">
                                <strong>${p.nome}</strong>
                                <span>CPF: ${p.cpf}</span>
                            </div>
                            <span class="status-tag">Agendado</span>
                        </li>`;
                });
            }
        })
        .catch(erro => console.error("Erro ao ler o arquivo JSON:", erro));
}

// Chama a função assim que o Dashboard abrir
window.onload = carregarDadosDoPlanoB;

function carregarPacientesNoDashboard() {
    fetch('pacientes.json')
        .then(response => response.json())
        .then(dados => {
            // 1. Atualiza o Total de Pacientes no card (ID: total-pacientes)
            const totalCard = document.getElementById('total-pacientes');
            if (totalCard) totalCard.innerText = dados.length;

            // 2. Preenche a lista de consultas com o nome do Eduardo (ID: lista-consultas)
            const lista = document.getElementById('lista-consultas');
            if (lista) {
                lista.innerHTML = ""; // Limpa o "Carregando..."
                
                if (dados.length === 0) {
                    lista.innerHTML = "<li>Nenhum paciente encontrado.</li>";
                }

                dados.forEach(p => {
                    lista.innerHTML += `
                        <li class="appointment-item">
                            <div class="appointment-info">
                                <strong>${p.nome}</strong>
                                <span>CPF: ${p.cpf}</span>
                            </div>
                            <span class="status-tag">Agendado</span>
                        </li>`;
                });
            }
        })
        .catch(erro => console.error("Erro: O arquivo pacientes.json não foi encontrado na pasta do site."));
}

// Isso faz o sistema carregar assim que o Dashboard abrir
window.onload = carregarPacientesNoDashboard;

// --- FUNÇÃO DE LOGIN COM GOOGLE ---
function loginGoogle() {
    const btn = document.querySelector('.google-btn');
    
    // 1. Efeito visual de carregamento (deixa mais técnico)
    if (btn) {
        btn.innerHTML = `<span>Conectando à conta Google...</span>`;
        btn.style.opacity = "0.7";
        btn.disabled = true;
    }

    // 2. Simulação de autenticação (Redirecionamento após 1.5 segundos)
    setTimeout(() => {
        console.log("Usuário autenticado via Google API.");
        // Redireciona para o Dashboard [3, 4]
        window.location.href = "dashboard.html";
    }, 1500);
    
}

