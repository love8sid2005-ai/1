<?php
require_once 'config.php';

// ВРЕМЕННО: Включите отладку
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// ВРЕМЕННО: Отключите проверку домена
// if (!validate_request()) {
//     http_response_code(403);
//     die(json_encode(['error' => 'Invalid origin']));
// }

// Базовые проверки
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    die(json_encode(['error' => 'Only POST allowed']));
}

// Получаем данные
$input = file_get_contents('php://input');
error_log("=== TELEGRAM DEBUG START ===");
error_log("Полученные RAW данные: " . $input);
error_log("Content-Type: " . ($_SERVER['CONTENT_TYPE'] ?? 'Not set'));
error_log("REMOTE_ADDR: " . ($_SERVER['REMOTE_ADDR'] ?? 'Unknown'));
error_log("HTTP_ORIGIN: " . ($_SERVER['HTTP_ORIGIN'] ?? 'Not set'));
error_log("HTTP_REFERER: " . ($_SERVER['HTTP_REFERER'] ?? 'Not set'));

$data = json_decode($input, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    $json_error = json_last_error_msg();
    error_log("JSON ошибка: " . $json_error);
    http_response_code(400);
    die(json_encode(['error' => 'Invalid JSON: ' . $json_error]));
}

if (!$data) {
    error_log("Данные пустые или не массив");
    error_log("Input было: '$input'");
    http_response_code(400);
    die(json_encode(['error' => 'No data or invalid format']));
}

error_log("Данные получены (массив): " . print_r($data, true));

// Проверяем обязательные поля
if ($data['source'] == 'contact') {
    if (empty($data['name']) || empty($data['phone'])) {
        error_log("Не хватает полей: name или phone");
        http_response_code(400);
        die(json_encode(['error' => 'Missing required fields: name and phone']));
    }
} else if ($data['source'] == 'calculator') {
    if (empty($data['email']) || empty($data['phone'])) {
        error_log("Не хватает полей: email или phone");
        http_response_code(400);
        die(json_encode(['error' => 'Missing required fields: email and phone']));
    }
} else {
    error_log("Неизвестный source: " . ($data['source'] ?? 'not set'));
    http_response_code(400);
    die(json_encode(['error' => 'Unknown source type']));
}

// Формируем сообщение
function format_message($data) {
    error_log("Формируем сообщение для source: " . $data['source']);
    
    $msg = "🚀 НОВАЯ ЗАЯВКА\n\n";
    
    if ($data['source'] == 'contact') {
        $msg .= "Имя: " . htmlspecialchars($data['name']) . "\n";
        $msg .= "Телефон: " . htmlspecialchars($data['phone']) . "\n";
        $msg .= "Сообщение: " . (htmlspecialchars($data['message']) ?: '—') . "\n";
    } else if ($data['source'] == 'calculator') {
        $msg .= "Email: " . htmlspecialchars($data['email']) . "\n";
        $msg .= "Телефон: " . htmlspecialchars($data['phone']) . "\n";
        $msg .= "Тип помещения: " . htmlspecialchars($data['type']) . "\n";
        $msg .= "Площадь: " . htmlspecialchars($data['area']) . " м²\n";
        $msg .= "Периодичность: " . htmlspecialchars($data['frequency']) . "\n";
        
        if (!empty($data['extras'])) {
            $msg .= "Доп. услуги: " . implode(", ", $data['extras']) . "\n";
        }
    }
    
    $msg .= "\nВремя: " . date('H:i d.m.Y');
    error_log("Сформировано сообщение: " . substr($msg, 0, 200) . "...");
    
    return $msg;
}

// Отправляем в Telegram
$message = format_message($data);
$url = "https://api.telegram.org/bot" . TELEGRAM_BOT_TOKEN . "/sendMessage";

error_log("Отправляем в Telegram URL: " . $url);
error_log("Chat ID: " . TELEGRAM_CHAT_ID);

$ch = curl_init();
curl_setopt_array($ch, [
    CURLOPT_URL => $url,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => [
        'chat_id' => TELEGRAM_CHAT_ID,
        'text' => $message,
        'parse_mode' => 'HTML'
    ],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_SSL_VERIFYPEER => false, // Временное отключение SSL проверки
    CURLOPT_SSL_VERIFYHOST => 0,
]);

error_log("Выполняем cURL запрос...");
$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curl_error = curl_error($ch);
curl_close($ch);

error_log("Telegram ответ код: " . $http_code);
error_log("Telegram ответ: " . $response);
error_log("cURL ошибка (если есть): " . $curl_error);

if ($http_code == 200) {
    $result = json_decode($response, true);
    if ($result && $result['ok']) {
        error_log("=== УСПЕХ: Сообщение отправлено в Telegram ===");
        error_log("Message ID: " . ($result['result']['message_id'] ?? 'unknown'));
        echo json_encode(['success' => true, 'message' => 'Отправлено']);
    } else {
        error_log("=== ОШИБКА: Telegram вернул ok=false ===");
        echo json_encode(['success' => false, 'error' => 'Telegram error', 'details' => $response]);
    }
} else {
    error_log("=== ОШИБКА: HTTP код $http_code ===");
    echo json_encode([
        'success' => false, 
        'error' => 'Send failed', 
        'http_code' => $http_code,
        'response' => $response,
        'curl_error' => $curl_error
    ]);
}

error_log("=== TELEGRAM DEBUG END ===");
?>