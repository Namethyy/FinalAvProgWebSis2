<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Avaliação 2 - Programação Web</title>

    <link rel="stylesheet" href="css/bootstrap.min.css">
    <link rel="stylesheet" href="css/style.css">
</head>
<body class="d-flex flex-column min-vh-100">

<header>
    <nav class="navbar navbar-expand-lg navbar-dark bg-blue">
        <div class="container">
            <a class="navbar-brand" href="index.php?page=home">Fazbear Soft</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item">
                        <a class="nav-link <?php echo ($page === 'home' ? 'active' : ''); ?>" href="index.php?page=home">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link <?php echo ($page === 'cadastro' ? 'active' : ''); ?>" href="index.php?page=cadastro">Cadastro</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</header>

<!-- Conteúdo Principal da Página -->
<main class="container my-5 flex-grow-1">
    <?php
    // Inclui o conteúdo da view específica (home.php ou cadastro.php)
    // A variável $viewPath foi definida no index.php
    if (isset($viewPath) && file_exists($viewPath)) {
        include $viewPath;
    } else {
        echo "<div class='alert alert-danger'>Erro: Arquivo da view não encontrado.</div>";
    }
    ?>
</main>

<!-- Rodapé -->
<footer class="bg-blue text-white text-center p-3 mt-auto">
    <p>&copy; <?php echo date('Y'); ?> - Avaliação 2 - Programação Web</p>
</footer>

<script src="js/bootstrap.bundle.min.js"></script>
<script src="js/app.js"></script>

<!-- === INÍCIO: MODAIS === -->

<!-- Modal de Informação (Para erros de validação, etc.) -->
<div class="modal fade" id="infoModal" tabindex="-1" aria-labelledby="infoModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="infoModalLabel">Aviso</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" id="infoModalBody">
                <!-- Conteúdo da mensagem será injetado aqui -->
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fechar</button>
            </div>
        </div>
    </div>
</div>

<!-- Modal de Confirmação (Para exclusão) -->
<div class="modal fade" id="confirmModal" tabindex="-1" aria-labelledby="confirmModalLabel" aria-hidden="true">
    <div class="modal-dialog">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="confirmModalLabel">Confirmação</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" id="confirmModalBody">
                <!-- Conteúdo da mensagem será injetado aqui -->
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                <button type="button" class="btn btn-danger" id="confirmModalBtn">Confirmar</button>
            </div>
        </div>
    </div>
</div>
<!-- === FIM: MODAIS === -->

</body>
</html>