<?php
$page = 'home';

if (isset($_GET['page'])) {
    $page = $_GET['page'];
}

$viewPath = 'views/' . $page . '.php';

// Verifica se o arquivo da view existe
if (file_exists($viewPath)) {
    include 'views/layout.php';
} else {
    http_response_code(404);
    echo "<h1>Erro 404</h1><p>Página não encontrada.</p>";
}
?>