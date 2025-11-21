<!-- Por favor, abra pelo index.php -->
<section class="mb-5">
    <h1 class="mb-4">Cadastro e Gerenciamento</h1>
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

    <div id="mensagem-status" class="mb-4" style="display: none;"></div>
    <div id="resultado-consulta" class="mb-4" style="display: none;">
        <h2 class="mb-3">Dados do Cadastro</h2>
        <div id="dados-container" class="p-3 border rounded">
        </div>
        <button id="btn-excluir" class="btn btn-danger mt-3">Exclusão</button>
    </div>

    <form id="form-alteracao" style="display: none;">
        <h2 class="mb-3">Alterar Dados</h2>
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