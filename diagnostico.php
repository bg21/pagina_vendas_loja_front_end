<?php
// Arquivo de diagnóstico para verificar configuração do Apache
header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Diagnóstico Apache</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
        .info { background: #e7f3ff; padding: 15px; margin: 10px 0; border-radius: 5px; border-left: 4px solid #2196f3; }
        .success { background: #e8f5e8; border-left: 4px solid #4caf50; }
        .error { background: #ffebee; border-left: 4px solid #f44336; }
        .warning { background: #fff3e0; border-left: 4px solid #ff9800; }
        pre { background: #f5f5f5; padding: 10px; border-radius: 3px; overflow-x: auto; }
    </style>
</head>
<body>
    <h1>🔍 Diagnóstico do Apache</h1>
    
    <div class="info">
        <h3>Informações do Servidor</h3>
        <p><strong>Servidor:</strong> <?php echo $_SERVER['SERVER_SOFTWARE'] ?? 'Não disponível'; ?></p>
        <p><strong>Versão PHP:</strong> <?php echo phpversion(); ?></p>
        <p><strong>Document Root:</strong> <?php echo $_SERVER['DOCUMENT_ROOT'] ?? 'Não disponível'; ?></p>
        <p><strong>Script Name:</strong> <?php echo $_SERVER['SCRIPT_NAME'] ?? 'Não disponível'; ?></p>
        <p><strong>Request URI:</strong> <?php echo $_SERVER['REQUEST_URI'] ?? 'Não disponível'; ?></p>
    </div>
    
    <div class="info">
        <h3>Módulos Apache</h3>
        <?php if (function_exists('apache_get_modules')): ?>
            <p><strong>mod_rewrite:</strong> 
                <?php echo in_array('mod_rewrite', apache_get_modules()) ? 
                    '<span style="color: green;">✅ Ativo</span>' : 
                    '<span style="color: red;">❌ Inativo</span>'; ?>
            </p>
            <p><strong>mod_headers:</strong> 
                <?php echo in_array('mod_headers', apache_get_modules()) ? 
                    '<span style="color: green;">✅ Ativo</span>' : 
                    '<span style="color: red;">❌ Inativo</span>'; ?>
            </p>
        <?php else: ?>
            <p class="warning">⚠️ Não foi possível verificar os módulos Apache</p>
        <?php endif; ?>
    </div>
    
    <div class="info">
        <h3>Teste de .htaccess</h3>
        <?php
        $htaccess_file = __DIR__ . '/.htaccess';
        if (file_exists($htaccess_file)) {
            echo '<p class="success">✅ Arquivo .htaccess encontrado</p>';
            echo '<p><strong>Conteúdo do .htaccess:</strong></p>';
            echo '<pre>' . htmlspecialchars(file_get_contents($htaccess_file)) . '</pre>';
        } else {
            echo '<p class="error">❌ Arquivo .htaccess não encontrado</p>';
        }
        ?>
    </div>
    
    <div class="info">
        <h3>Teste de Redirecionamento</h3>
        <p>Testando se o .htaccess está funcionando...</p>
        <?php
        // Simular teste de redirecionamento
        $test_url = 'http://' . $_SERVER['HTTP_HOST'] . dirname($_SERVER['REQUEST_URI']) . '/';
        echo '<p><strong>URL de teste:</strong> <a href="' . $test_url . '" target="_blank">' . $test_url . '</a></p>';
        ?>
    </div>
    
    <div class="info">
        <h3>Arquivos no Diretório</h3>
        <pre><?php
        $files = scandir(__DIR__);
        foreach ($files as $file) {
            if ($file != '.' && $file != '..') {
                $type = is_dir($file) ? '[DIR]' : '[FILE]';
                echo $type . ' ' . $file . "\n";
            }
        }
        ?></pre>
    </div>
    
    <div class="info">
        <h3>Próximos Passos</h3>
        <ol>
            <li>Verifique se o módulo <code>mod_rewrite</code> está ativo</li>
            <li>Teste acessar: <a href="index.html" target="_blank">index.html</a></li>
            <li>Teste acessar: <a href="./" target="_blank">./ (diretório)</a></li>
            <li>Se não funcionar, verifique as configurações do Apache</li>
        </ol>
    </div>
</body>
</html>
