// js/app.js

// Espera o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {

    // --- Seletores de Elementos ---
    const formConsulta = document.getElementById('form-consulta');
    const inputConsultaId = document.getElementById('consulta-id');

    const divMensagemStatus = document.getElementById('mensagem-status');

    const divResultadoConsulta = document.getElementById('resultado-consulta');
    const divDadosContainer = document.getElementById('dados-container');
    const btnExcluir = document.getElementById('btn-excluir');

    const formAlteracao = document.getElementById('form-alteracao');
    const inputAlterarId = document.getElementById('alterar-id');
    const inputAlterarNome = document.getElementById('alterar-nome');
    const inputAlterarDepartamento = document.getElementById('alterar-departamento');
    const inputAlterarEndereco = document.getElementById('alterar-endereco');
    const inputAlterarEmail = document.getElementById('alterar-email');

    // Instâncias dos Modais (requer Bootstrap JS)
    let infoModalInstance = null;
    let confirmModalInstance = null;

    // Elementos dos modais (definidos no layout.php)
    const infoModalElement = document.getElementById('infoModal');
    const infoModalLabel = document.getElementById('infoModalLabel');
    const infoModalBody = document.getElementById('infoModalBody');

    const confirmModalElement = document.getElementById('confirmModal');
    const confirmModalLabel = document.getElementById('confirmModalLabel');
    const confirmModalBody = document.getElementById('confirmModalBody');
    let confirmModalBtn = document.getElementById('confirmModalBtn'); // Usar 'let' pois será clonado

    // Inicializa as instâncias dos modais
    if (infoModalElement) {
        infoModalInstance = new bootstrap.Modal(infoModalElement);
    }
    if (confirmModalElement) {
        confirmModalInstance = new bootstrap.Modal(confirmModalElement);
    }


    // URL base da API
    const API_URL = 'https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro/';

    // Variável para armazenar o ID consultado
    let idConsultado = null;

    // --- Funções ---

    /**
     * Exibe o modal de informação
     * @param {string} title - Título do modal
     * @param {string} message - Mensagem a ser exibida
     */
    function showInfoModal(title, message) {
        if (!infoModalInstance) return;

        infoModalLabel.textContent = title;
        infoModalBody.textContent = message;
        infoModalInstance.show();
    }

    /**
     * Exibe o modal de confirmação
     * @param {string} title - Título do modal
     * @param {string} message - Mensagem de confirmação
     * @param {function} onConfirm - Função a ser executada ao confirmar
     */
    function showConfirmModal(title, message, onConfirm) {
        if (!confirmModalInstance) return;

        confirmModalLabel.textContent = title;
        confirmModalBody.textContent = message;

        // Remove listeners antigos para evitar chamadas múltiplas
        // Clonando o botão e substituindo-o
        const newConfirmBtn = confirmModalBtn.cloneNode(true);
        confirmModalBtn.parentNode.replaceChild(newConfirmBtn, confirmModalBtn);

        // Atualiza a referência
        confirmModalBtn = newConfirmBtn;

        // Adiciona o novo listener
        confirmModalBtn.addEventListener('click', () => {
            onConfirm(); // Executa a função de callback
            confirmModalInstance.hide();
        }, { once: true }); // Garante que o listener rode só uma vez

        confirmModalInstance.show();
    }


    /**
     * Exibe a mensagem de status (Ok/Erro)
     * @param {string} status - "Ok" ou "Erro"
     * @param {string} mensagem - A mensagem retornada pela API
     */
    function mostrarMensagem(status, mensagem) {
        divMensagemStatus.innerHTML = ''; // Limpa mensagens anteriores
        divMensagemStatus.style.display = 'block';

        const classe = (status.toLowerCase() === 'ok') ? 'mensagem-ok' : 'mensagem-erro';

        divMensagemStatus.innerHTML = `<div class="${classe}" role="alert">${mensagem}</div>`;
    }

    /**
     * Limpa os resultados e formulários
     */
    function resetarCampos() {
        divMensagemStatus.style.display = 'none';
        divResultadoConsulta.style.display = 'none';
        formAlteracao.style.display = 'none';
        divDadosContainer.innerHTML = '';
        formAlteracao.reset();
        idConsultado = null;
    }

    /**
     * Função para fazer a requisição GET (Consultar)
     */
    async function consultarDados(id) {
        resetarCampos(); // Limpa dados antigos

        try {
            const response = await fetch(API_URL + id, {
                method: 'GET'
            });

            if (!response.ok) {
                throw new Error(`Erro na requisição: ${response.statusText}`);
            }

            const data = await response.json();

            // Verifica se os dados esperados existem
            if (data && data.id) {
                idConsultado = data.id;

                // 1. Exibir dados na div #resultado-consulta
                divDadosContainer.innerHTML = `
                    <p><strong>ID:</strong> ${data.id}</p>
                    <p><strong>Nome:</strong> ${data.nome}</p>
                    <p><strong>Departamento:</strong> ${data.departamento}</p>
                    <p><strong>Endereço:</strong> ${data.endereco}</p>
                    <p><strong>Email:</strong> ${data.email}</p>
                `;
                divResultadoConsulta.style.display = 'block';

                // 2. Preencher e exibir formulário de alteração
                inputAlterarId.value = data.id;
                inputAlterarNome.value = data.nome;
                inputAlterarDepartamento.value = data.departamento;
                inputAlterarEndereco.value = data.endereco;
                inputAlterarEmail.value = data.email;
                formAlteracao.style.display = 'block';

            } else {
                mostrarMensagem('Erro', 'ID não encontrado ou resposta inválida.');
            }

        } catch (error) {
            console.error('Erro ao consultar:', error);
            mostrarMensagem('Erro', `Falha ao consultar dados. (Erro: ${error.message})`);
        }
    }

    /**
     * Função para fazer a requisição DELETE (Excluir)
     */
    async function excluirDados() {
        if (!idConsultado) return;

        // Substitui o confirm() pelo modal
        showConfirmModal(
            'Confirmar Exclusão',
            `Tem certeza que deseja excluir o cadastro ID: ${idConsultado}?`,
            async () => { // Esta é a função onConfirm (callback)
                try {
                    const response = await fetch(API_URL + idConsultado, {
                        method: 'DELETE'
                    });

                    const data = await response.json();

                    mostrarMensagem(data.status, data.mensagem);

                    // Se a exclusão foi OK, limpar os campos
                    if (data.status.toLowerCase() === 'ok') {
                        // Atraso para o usuário ler a msg
                        setTimeout(() => {
                            resetarCampos();
                            inputConsultaId.value = ''; // Limpa o campo de consulta
                        }, 2000);
                    }

                } catch (error) {
                    console.error('Erro ao excluir:', error);
                    mostrarMensagem('Erro', `Falha ao excluir dados. (Erro: ${error.message})`);
                }
            } // Fim da função onConfirm
        );
    }

    /**
     * Função para fazer a requisição PUT (Alterar)
     */
    async function alterarDados(event) {
        event.preventDefault(); // Impede o envio padrão do formulário

        if (!idConsultado) return;

        // Coleta os dados do formulário de alteração
        const dadosParaAlterar = {
            id: parseInt(inputAlterarId.value, 10),
            nome: inputAlterarNome.value,
            departamento: inputAlterarDepartamento.value,
            endereco: inputAlterarEndereco.value,
            email: inputAlterarEmail.value
        };

        try {
            const response = await fetch(API_URL + idConsultado, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dadosParaAlterar)
            });

            const data = await response.json();

            mostrarMensagem(data.status, data.mensagem);

            // Se a alteração foi OK, atualiza os dados na tela
            if (data.status.toLowerCase() === 'ok') {
                // Re-exibe os dados atualizados
                divDadosContainer.innerHTML = `
                    <p><strong>ID:</strong> ${dadosParaAlterar.id}</p>
                    <p><strong>Nome:</strong> ${dadosParaAlterar.nome}</p>
                    <p><strong>Departamento:</strong> ${dadosParaAlterar.departamento}</p>
                    <p><strong>Endereço:</strong> ${dadosParaAlterar.endereco}</p>
                    <p><strong>Email:</strong> ${dadosParaAlterar.email}</p>
                `;
            }

        } catch (error) {
            console.error('Erro ao alterar:', error);
            mostrarMensagem('Erro', `Falha ao alterar dados. (Erro: ${error.message})`);
        }
    }

    // --- Event Listeners ---

    // 1. Listener para o formulário de CONSULTA
    if (formConsulta) {
        formConsulta.addEventListener('submit', (event) => {
            event.preventDefault(); // Impede o envio padrão do formulário
            const id = inputConsultaId.value;
            const idNumerico = parseInt(id, 10);

            // --- VALIDAÇÃO ADICIONADA ---
            if (!id || idNumerico <= 0) {
                // Chama o modal de informação
                showInfoModal('Valor Inválido', 'O ID informado deve ser um número maior que zero.');
                return; // Para a execução
            }
            // --- FIM DA VALIDAÇÃO ---

            if (id) {
                consultarDados(id);
            }
        });
    }

    // 2. Listener para o botão de EXCLUSÃO
    if (btnExcluir) {
        btnExcluir.addEventListener('click', excluirDados);
    }

    // 3. Listener para o formulário de ALTERAÇÃO
    if (formAlteracao) {
        formAlteracao.addEventListener('submit', alterarDados);
    }

});