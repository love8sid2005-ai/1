<?php
// secure/api/config.php

// ВРЕМЕННО: Включите отладку
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Запрещаем прямой доступ к файлу
if (basename($_SERVER['PHP_SELF']) == basename(__FILE__)) {
    die('Access denied');
}

// Токены
define('TELEGRAM_BOT_TOKEN', '8506261784:AAHeE2XWn5yXSdi2Z191upa81JO4tMkl7QQ');
define('TELEGRAM_CHAT_ID', '-1003300641832');

// Проверка домена (ВРЕМЕННО упрощена)
function validate_request() {
    // ВРЕМЕННО: разрешаем все запросы для отладки
    return true;
    
    /*
    // Рабочая версия (закомментирована)
    $allowed_domains = ['clean-world.online', 'www.clean-world.online'];
    $allowed_ips = ['127.0.0.1', '::1']; // localhost
    
    $origin = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    
    // Проверяем IP
    if (in_array($ip, $allowed_ips)) {
        error_log("Доступ разрешен по IP: $ip");
        return true;
    }
    
    // Проверяем домен
    foreach ($allowed_domains as $domain) {
        if (strpos($origin, $domain) !== false) {
            error_log("Доступ разрешен по домену: $domain (origin: $origin)");
            return true;
        }
    }
    
    error_log("Доступ запрещен. IP: $ip, Origin: $origin");
    return false;
    */
}
?>