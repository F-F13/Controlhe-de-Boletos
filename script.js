let botaoSelecionado = null; // guarda qual botão "Pagar" foi clicado

// Abre o modal ao clicar em qualquer botão .btn1
document.querySelectorAll(".btn1").forEach(btn => {
    btn.addEventListener("click", () => {
        // se o botão já foi pago, não faz nada
        if (btn.classList.contains("pago")) return;

        botaoSelecionado = btn; // guarda o botão atual
        document.getElementById("modalpagamento").style.display = "flex";
    });
});

// Fecha o modal
document.getElementById("fecharModal").addEventListener("click", () => {
    document.getElementById("modalpagamento").style.display = "none";
});

// Selecionar forma de pagamento
let formaSelecionada = null;
document.querySelectorAll(".forma").forEach(botao => {
    botao.addEventListener("click", () => {
        document.querySelectorAll(".forma").forEach(b => b.classList.remove("selecionada"));
        botao.classList.add("selecionada");
        formaSelecionada = botao.dataset.tipo; // salva a escolha
    });
});

// Confirmar pagamento
document.getElementById("confirmarPagamento").addEventListener("click", () => {
    if (!formaSelecionada) {
        alert("Selecione uma forma de pagamento antes de confirmar.");
        return;
    }

    // Muda o botão original para "Pago"
    botaoSelecionado.textContent = "Pago ✅";
    botaoSelecionado.classList.add("pago");
    botaoSelecionado.disabled = true;

    // Fecha o modal
    document.getElementById("modalpagamento").style.display = "none";

    // Reseta a forma selecionada
    formaSelecionada = null;
    document.querySelectorAll(".forma").forEach(b => b.classList.remove("selecionada"));
});
document.addEventListener('DOMContentLoaded', () => {
    const modalAdicionar = document.getElementById('modalAdicionarBoleto');
    const btnAbrir = document.getElementById('btnAbrirModalAdicionarBoleto');
    const btnFechar = document.getElementById('fecharModalAdicionar');
    const btnSalvar = document.getElementById('salvarNovoBoleto');
    const form = document.getElementById('formAdicionarBoleto');

    const colunaEmpresa = document.querySelector('.boletos-grid ul:nth-child(1)');
    const colunaValor = document.querySelector('.boletos-grid ul:nth-child(2)');
    const colunaVencimento = document.querySelector('.boletos-grid ul:nth-child(3)');
    const colunaPagamento = document.querySelector('.boletos-grid ul:nth-child(4)');

    const fecharModal = () => {
        modalAdicionar.style.display = 'none';
        form.reset();
    };

    btnAbrir.addEventListener('click', () => {
        modalAdicionar.style.display = 'block';
    });

    btnFechar.addEventListener('click', fecharModal);

    window.addEventListener('click', (event) => {
        if (event.target === modalAdicionar) {
            fecharModal();
        }
    });

    btnSalvar.addEventListener('click', (event) => {
        event.preventDefault();

        const empresaNomeInput = document.getElementById('empresaNome');
        const valorInput = document.getElementById('boletoValor');
        const vencimentoInput = document.getElementById('boletoVencimento');

        if (!empresaNomeInput.value || !valorInput.value || !vencimentoInput.value) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        const novoBoleto = {
            empresaNome: empresaNomeInput.value,
            valor: valorInput.value,
            vencimento: vencimentoInput.value
        };

        const valorNumerico = parseFloat(novoBoleto.valor.replace(',', '.'));
        const valorFormatado = valorNumerico.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const vencimentoFormatado = novoBoleto.vencimento;

        colunaEmpresa.innerHTML += `<li>${novoBoleto.empresaNome}</li>`;
        colunaValor.innerHTML += `<li>${valorFormatado}</li>`;
        colunaVencimento.innerHTML += `<li>${vencimentoFormatado}</li>`;
        colunaPagamento.innerHTML += `<li><button class="btn1">Pagar</button></li>`;

        fecharModal();
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Lógica do Modal (Abrir e Fechar) ---
    const modal = document.getElementById('modalAdicionarBoleto');
    const btnAbrir = document.getElementById('abrirModalAdicionar');
    const btnFechar = document.getElementById('fecharModalAdicionar');
    const btnAdicionar = document.getElementById('adicionarNovoBoleto');

    // Funções do Modal
    btnAbrir.onclick = () => { modal.style.display = "block"; }
    btnFechar.onclick = () => { modal.style.display = "none"; }
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    }

    // --- 2. Lógica de Adicionar Boleto (Interação com a Tabela) ---

    btnAdicionar.onclick = function () {
        // A. Pega os valores dos inputs
        const nomeEmpresa = document.getElementById('nomeEmpresa').value.trim();
        const valorBoleto = document.getElementById('valorBoleto').value.trim();
        const vencimentoBoleto = document.getElementById('vencimentoBoleto').value.trim();

        // Validação simples
        if (!nomeEmpresa || !valorBoleto || !vencimentoBoleto) {
            alert("Por favor, preencha o Nome da Empresa, o Valor e o Vencimento.");
            return;
        }

        // B. Formata o valor e a data
        // Converte para Real (opcional, mas recomendado)
        const valorFormatado = parseFloat(valorBoleto).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        // Formata a data (de AAAA-MM-DD para DD/MM/AAAA)
        const [ano, mes, dia] = vencimentoBoleto.split('-');
        const dataFormatada = `${dia}/${mes}/${ano}`;

        // C. Encontra as colunas na sua tabela
        const colunas = document.querySelectorAll('.boletos-grid .coluna');

        // Supondo que as colunas estejam na ordem: Empresa, Valor, Vencimento, Pagamento
        if (colunas.length < 4) {
            console.error("Não foi possível encontrar as 4 colunas da tabela.");
            return;
        }

        // D. Cria e anexa os novos itens (<li>) em cada coluna

        // Coluna 1: Empresa
        const liEmpresa = document.createElement('li');
        liEmpresa.textContent = nomeEmpresa;
        colunas[0].appendChild(liEmpresa);

        // Coluna 2: Valor
        const liValor = document.createElement('li');
        liValor.textContent = valorFormatado;
        colunas[1].appendChild(liValor);

        // Coluna 3: Vencimento
        const liVencimento = document.createElement('li');
        liVencimento.textContent = dataFormatada;
        colunas[2].appendChild(liVencimento);

        // Coluna 4: Pagamento (Cria o botão "Pagar")
        const liPagamento = document.createElement('li');
        liPagamento.innerHTML = '<button class="btn1">Pagar</button>';
        colunas[3].appendChild(liPagamento);


        // E. Limpa os campos e fecha o modal
        document.getElementById('nomeEmpresa').value = '';
        document.getElementById('enderecoEmpresa').value = '';
        document.getElementById('cnpjEmpresa').value = '';
        document.getElementById('valorBoleto').value = '';
        document.getElementById('vencimentoBoleto').value = '';

        modal.style.display = "none";
    }
});
document.addEventListener('DOMContentLoaded', () => {

    const hoje = new Date();
    const parseDate = (dateString) => {
        const parts = dateString.split('/');
        return new Date(parts[2], parts[1] - 1, parts[0]); 
    };

    const modal = document.getElementById('modalAdicionarBoleto');
    const btnAbrir = document.getElementById('abrirModalAdicionar');
    const btnFechar = document.getElementById('fecharModalAdicionar');
    const btnAdicionar = document.getElementById('adicionarNovoBoleto');
    
    const botoesSelecao = document.querySelectorAll('.btn-opcao-selecao');
    const secoesInput = document.querySelectorAll('.secao-input');

    const colunas = document.querySelectorAll('.boletos-grid .coluna');
    const colunaEmpresa = colunas.length > 0 ? colunas[0] : null;
    const colunaValor = colunas.length > 1 ? colunas[1] : null;
    const colunaVencimento = colunas.length > 2 ? colunas[2] : null;
    const colunaPagamento = colunas.length > 3 ? colunas[3] : null;

    if (btnAbrir) {
        btnAbrir.onclick = () => { 
            modal.style.display = "block"; 
            if (botoesSelecao[0]) botoesSelecao[0].click();
        }
    }
    
    if (btnFechar) {
        btnFechar.onclick = () => { modal.style.display = "none"; }
    }
    
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    }

    botoesSelecao.forEach(btn => {
        btn.addEventListener('click', () => {
            const secaoAlvoId = 'secao-' + btn.getAttribute('data-secao');

            botoesSelecao.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            secoesInput.forEach(secao => secao.classList.add('hidden'));
            const secaoAlvo = document.getElementById(secaoAlvoId);
            if (secaoAlvo) {
                secaoAlvo.classList.remove('hidden');
            }
        });
    });

    function atualizarGraficoEDestaques() {
        if (!colunaVencimento || !colunaPagamento) return;

        const linhasEmpresa = Array.from(colunaEmpresa.querySelectorAll('li')).slice(1);
        const linhasValor = Array.from(colunaValor.querySelectorAll('li')).slice(1);
        const linhasVencimento = Array.from(colunaVencimento.querySelectorAll('li')).slice(1);
        const linhasPagamento = Array.from(colunaPagamento.querySelectorAll('li')).slice(1);

        const totalBoletos = linhasVencimento.length;
        if (totalBoletos === 0) return;

        let contagem = { pagos: 0, pendentes: 0, vencidos: 0 };

        for (let i = 0; i < totalBoletos; i++) {
            const liEmpresa = linhasEmpresa[i];
            const liValor = linhasValor[i];
            const liVencimento = linhasVencimento[i];
            const btnPagamento = linhasPagamento[i].querySelector('.btn1');
            
            [liEmpresa, liValor, liVencimento].forEach(li => li.classList.remove('boleto-vencido'));

            const isPago = btnPagamento && btnPagamento.classList.contains('pago');
            
            if (isPago) {
                contagem.pagos++;
            } else {
                const dataVencimento = parseDate(liVencimento.textContent.trim());
                
                if (dataVencimento < hoje && dataVencimento.toDateString() !== hoje.toDateString()) {
                    contagem.vencidos++;
                    [liEmpresa, liValor, liVencimento].forEach(li => li.classList.add('boleto-vencido'));
                } else {
                    contagem.pendentes++;
                }
            }
        }

        const percPagos = Math.round((contagem.pagos / totalBoletos) * 100);
        const percPendentes = Math.round((contagem.pendentes / totalBoletos) * 100);
        const percVencidos = Math.max(0, 100 - percPagos - percPendentes); 

        const updateBar = (id, percentage, label) => {
            const bar = document.getElementById(id);
            if (bar) {
                bar.style.width = percentage + '%';
                bar.textContent = `${label}: ${percentage}%`;
                const container = document.getElementById('progress' + label.replace(':', '') + 'Container');
                if (container) container.setAttribute('aria-valuenow', percentage);
            }
        };

        updateBar('progressBarPagos', percPagos, 'Pagos');
        updateBar('progressBarPendentes', percPendentes, 'Pendentes');
        updateBar('progressBarVencidos', percVencidos, 'Vencidos');
    }

    function configurarBotoesPagamento() {
        if (!colunaPagamento) return;
        
        const botoes = colunaPagamento.querySelectorAll('.btn1');
        botoes.forEach(btn => {
            btn.removeEventListener('click', handlePagarClick);
            btn.addEventListener('click', handlePagarClick);
        });
    }
    
    function handlePagarClick(event) {
        const btn = event.target;
        if (!btn.classList.contains('pago')) {
            btn.classList.add('pago');
            btn.textContent = 'Pago ✅';
            btn.disabled = true;
            atualizarGraficoEDestaques();
        }
    }

    if (btnAdicionar) {
        btnAdicionar.onclick = function() {
            const nomeEmpresa = document.getElementById('nomeEmpresa').value.trim();
            const valorBoleto = document.getElementById('valorBoleto').value.trim();
            const vencimentoBoleto = document.getElementById('vencimentoBoleto').value.trim();
            
            if (!nomeEmpresa || !valorBoleto || !vencimentoBoleto) {
                alert("Por favor, preencha o Nome da Empresa, o Valor e a Data de Vencimento.");
                return;
            }

            const valorFormatado = parseFloat(valorBoleto).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });

            const [ano, mes, dia] = vencimentoBoleto.split('-');
            const dataFormatada = `${dia}/${mes}/${ano}`;

            if (colunas.length >= 4) {
                const liEmpresa = document.createElement('li');
                liEmpresa.textContent = nomeEmpresa;
                colunaEmpresa.appendChild(liEmpresa);

                const liValor = document.createElement('li');
                liValor.textContent = valorFormatado;
                colunaValor.appendChild(liValor);

                const liVencimento = document.createElement('li');
                liVencimento.textContent = dataFormatada;
                colunaVencimento.appendChild(liVencimento);

                const liPagamento = document.createElement('li');
                liPagamento.innerHTML = '<button class="btn1">Pagar</button>';
                colunaPagamento.appendChild(liPagamento);
            }

            document.getElementById('nomeEmpresa').value = '';
            document.getElementById('cnpjEmpresa').value = '';
            document.getElementById('enderecoEmpresa').value = '';
            document.getElementById('valorBoleto').value = '';
            document.getElementById('vencimentoBoleto').value = '';
            
            modal.style.display = "none";
            
            configurarBotoesPagamento();
            atualizarGraficoEDestaques();
        }
    }

    configurarBotoesPagamento();
    atualizarGraficoEDestaques();
});