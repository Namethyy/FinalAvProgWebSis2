document.addEventListener('DOMContentLoaded', () => {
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

    let infoModalInstance = null;
    let confirmModalInstance = null;

    const infoModalElement = document.getElementById('infoModal');
    const infoModalLabel = document.getElementById('infoModalLabel');
    const infoModalBody = document.getElementById('infoModalBody');

    const confirmModalElement = document.getElementById('confirmModal');
    const confirmModalLabel = document.getElementById('confirmModalLabel');
    const confirmModalBody = document.getElementById('confirmModalBody');
    let confirmModalBtn = document.getElementById('confirmModalBtn'); // Usar 'let' pois será clonado


    if (infoModalElement) {
        infoModalInstance = new bootstrap.Modal(infoModalElement);
    }
    if (confirmModalElement) {
        confirmModalInstance = new bootstrap.Modal(confirmModalElement);
    }

    const API_URL = 'https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro/';
    let idConsultado = null;

    // ====== Funções =========
    function showInfoModal(title, message) {
        if (!infoModalInstance) return;

        infoModalLabel.textContent = title;
        infoModalBody.textContent = message;
        infoModalInstance.show();
    }


    function showConfirmModal(title, message, onConfirm) {
        if (!confirmModalInstance) return;
        confirmModalLabel.textContent = title;
        confirmModalBody.textContent = message;

        const newConfirmBtn = confirmModalBtn.cloneNode(true);
        confirmModalBtn.parentNode.replaceChild(newConfirmBtn, confirmModalBtn);
        confirmModalBtn = newConfirmBtn;
        confirmModalBtn.addEventListener('click', () => {
            onConfirm();
            confirmModalInstance.hide();
        }, { once: true });
        confirmModalInstance.show();
    }

    function mostrarMensagem(status, mensagem) {
        divMensagemStatus.innerHTML = '';
        divMensagemStatus.style.display = 'block';
        const classe = (status.toLowerCase() === 'ok') ? 'mensagem-ok' : 'mensagem-erro';
        divMensagemStatus.innerHTML = `<div class="${classe}" role="alert">${mensagem}</div>`;
    }

    function resetarCampos() {
        divMensagemStatus.style.display = 'none';
        divResultadoConsulta.style.display = 'none';
        formAlteracao.style.display = 'none';
        divDadosContainer.innerHTML = '';
        formAlteracao.reset();
        idConsultado = null;
    }

    async function consultarDados(id) {
        resetarCampos();
        try {
            const response = await fetch(API_URL + id, {
                method: 'GET'
            });
            if (!response.ok) {
                throw new Error(`Falha na requisição! ${response.statusText}`);
            }
            const data = await response.json();

            // Valida se os dados esperados existem
            if (data && data.id) {
                idConsultado = data.id;

                // Atualiza a div de resultado da consulta
                divDadosContainer.innerHTML = `
                    <p><strong>ID:</strong> ${data.id}</p>
                    <p><strong>Nome:</strong> ${data.nome}</p>
                    <p><strong>Departamento:</strong> ${data.departamento}</p>
                    <p><strong>Endereço:</strong> ${data.endereco}</p>
                    <p><strong>Email:</strong> ${data.email}</p>
                `;
                divResultadoConsulta.style.display = 'block';

                // Preencher e exibir formulário de alteração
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
            console.error('A consulta falhou! ', error);
            mostrarMensagem('Erro', `Falhou ao consultar os dados! ${error.message}`);
        }
    }

    async function excluirDados() {
        if (!idConsultado) return;
        showConfirmModal(
            'Confirmar Exclusão',
            `Tem certeza que deseja excluir o cadastro ID: ${idConsultado}?`,
            async () => {
                try {
                    const response = await fetch(API_URL + idConsultado, {
                        method: 'DELETE'
                    });
                    const data = await response.json();
                    mostrarMensagem(data.status, data.mensagem);

                    // Se a exclusão foi bem-sucedida, limpar os campos
                    if (data.status.toLowerCase() === 'ok') {
                        // Atraso para o usuário ler a msg
                        setTimeout(() => {
                            resetarCampos();
                            inputConsultaId.value = '';
                        }, 2000);
                    }

                } catch (error) {
                    console.error('Erro ao excluir:', error);
                    mostrarMensagem('Erro', `Falha ao excluir dados. (Erro: ${error.message})`);
                }
            }
        );
    }
    async function alterarDados(event) {
        event.preventDefault();
        if (!idConsultado) return;
        // Inputs do formulário de alteração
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

            // Alteração bem sucedida?
            if (data.status.toLowerCase() === 'ok') {
                // Atualiza o conteudo na tela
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

    // ========== Listeners ==========

    // Listener para o formulário de consulta
    if (formConsulta) {
        formConsulta.addEventListener('submit', (event) => {
            event.preventDefault();
            const id = inputConsultaId.value;
            const idNumerico = parseInt(id, 10);

            // Validar se o id é maior que 0
            if (!id || idNumerico <= 0) {
                showInfoModal('Valor Inválido', 'O ID informado deve ser um número maior que zero.');
                return;
            }

            if (id) {
                consultarDados(id);
            }
        });
    }

    // Listener para o botão de exclusão
    if (btnExcluir) {
        btnExcluir.addEventListener('click', excluirDados);
    }

    // Listener para o formulário de alteração
    if (formAlteracao) {
        formAlteracao.addEventListener('submit', alterarDados);
    }
});