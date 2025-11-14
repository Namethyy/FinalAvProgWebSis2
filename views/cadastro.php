<!-- views/cadastro.php -->
<section class="mb-5">
    <h1 class="mb-4">Cadastro e Gerenciamento</h1>

    <!-- 1. Formulário de Consulta (GET) -->
    <form id="form-consulta" class="mb-4 p-4 border rounded-3 bg-light">
        <div class="row g-3 align-items-end">
            <div class="col-md-4">
                <label for="consulta-id" class="form-label">Consultar por ID:</label>
                <input type="number" class="form-control" id="consulta-id" placeholder="Digite o ID" required>
            </div>
            <div class="col-md-4">
                <button type="submit" class="btn btn-primary w-100">Consultar</button>
            </div>
        </div>
    </form>

    <!-- 2. Div para Mensagens de Status (Exclusão/Alteração) -->
    <!-- Será preenchida via JS -->
    <div id="mensagem-status" class="mb-4" style="display: none;"></div>

    <!-- 3. Div para Resultado da Consulta (GET) e Botão de Exclusão (DELETE) -->
    <!-- Será preenchida via JS -->
    <div id="resultado-consulta" class="mb-4" style="display: none;">
        <h2 class="mb-3">Dados do Cadastro</h2>
        <div id="dados-container" class="p-3 border rounded">
            <!-- Dados do usuário serão inseridos aqui -->
        </div>
        <button id="btn-excluir" class="btn btn-danger mt-3">Exclusão</button>
    </div>

    <!-- 4. Formulário de Alteração (PUT) -->
    <!-- Ficará oculto até uma consulta ser feita -->
    <form id="form-alteracao" style="display: none;">
        <h2 class="mb-3">Alterar Dados</h2>
        <!-- Campo ID oculto para referência -->
        <input type="hidden" id="alterar-id">

        <div class="mb-3">
            <label for="alterar-nome" class="form-label">Nome:</label>
            <input type="text" class="form-control" id="alterar-nome" required>
        </div>
        <div class="mb-3">
            <label for="alterar-departamento" class="form-label">Departamento:</label>
            <input type="text" class="form-control" id="alterar-departamento" required>
        </div>
        <div class="mb-3">
            <label for="alterar-endereco" class="form-label">Endereço:</label>
            <input type="text" class="form-control" id="alterar-endereco" required>
        </div>
        <div class="mb-3">
            <label for="alterar-email" class="form-label">Email:</label>
            <input type="email" class="form-control" id="alterar-email" required>
        </div>
        <button type="submit" class="btn btn-success">Alterar</button>
    </form>
</section>