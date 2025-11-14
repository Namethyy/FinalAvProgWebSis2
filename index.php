<?php
// index.php - Controlador Frontal (Roteador)

// Define a página padrão
$page = 'home';

// Verifica se a ?page= foi passada na URL
if (isset($_GET['page'])) {
    $page = $_GET['page'];
}

// Define o caminho para o arquivo da view
$viewPath = 'views/' . $page . '.php';

// Verifica se o arquivo da view existe
if (file_exists($viewPath)) {
    // Se existir, carrega o layout principal
    // O layout irá incluir o arquivo da view específica ($viewPath)
    include 'views/layout.php';
} else {
    // Se não existir, mostra uma página de erro 404
    http_response_code(404);
    echo "<h1>Erro 404</h1><p>Página não encontrada.</p>";
    // Opcionalmente, você pode criar uma view 'views/404.php' e incluí-la
    // include 'views/404.php';
}
?>