<?php
/**
 * Receptor nativo PHP para formularios de Management Gourmet en SiteGround.
 * Envía cada consulta directamente a ecuador@managementgourmet.com sin plugins ni terceros.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido.']);
    exit;
}

// Leer JSON o POST clásico
$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot antispam: si un bot llena este campo oculto, respondemos OK silenciosamente
$honeypot = trim((string)($data['website'] ?? ''));
if ($honeypot !== '') {
    echo json_encode(['ok' => true, 'message' => 'Consulta recibida.']);
    exit;
}

function clean_line(string $val, int $max = 200): string {
    $val = str_replace(["\r", "\n", "\0"], ' ', trim($val));
    return mb_substr($val, 0, $max, 'UTF-8');
}

function clean_text(string $val, int $max = 2500): string {
    $val = str_replace("\0", '', trim($val));
    return mb_substr($val, 0, $max, 'UTF-8');
}

$nombre   = clean_line((string)($data['nombre'] ?? ''), 120);
$correo   = clean_line((string)($data['correo'] ?? ''), 160);
$telefono = clean_line((string)($data['telefono'] ?? ''), 40);
$empresa  = clean_line((string)($data['empresa'] ?? ''), 160);
$locales  = clean_line((string)($data['locales'] ?? 'No especificado'), 80);
$reto     = clean_text((string)($data['reto'] ?? ''), 2500);
$lopdp    = !empty($data['lopdp']);

if ($nombre === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL) || $empresa === '' || mb_strlen($reto, 'UTF-8') < 8 || !$lopdp) {
    http_response_code(422);
    echo json_encode([
        'ok' => false,
        'error' => 'Por favor completa tu nombre, correo válido, negocio, reto principal y aceptación LOPDP.'
    ]);
    exit;
}

$to      = 'ecuador@managementgourmet.com';
$subject = '=?UTF-8?B?' . base64_encode("Nueva consulta web: {$empresa} ({$nombre})") . '?=';
$dateEc  = gmdate('Y-m-d H:i', time() - 5 * 3600) . ' (Ecuador)';
$waClean = preg_replace('/\D+/', '', $telefono);
if (strlen($waClean) === 10 && substr($waClean, 0, 1) === '0') {
    $waClean = '593' . substr($waClean, 1);
}
$waLink  = $waClean !== '' ? "https://wa.me/{$waClean}" : 'No indicado';

$body = "Nueva solicitud de diagnóstico desde managementgourmet.com\n"
      . "====================================================================\n\n"
      . "Fecha: {$dateEc}\n"
      . "Nombre: {$nombre}\n"
      . "Correo: {$correo}\n"
      . "Teléfono / WhatsApp: " . ($telefono !== '' ? $telefono : 'No indicado') . "\n"
      . "Enlace rápido WhatsApp: {$waLink}\n"
      . "Restaurante / Cadena / Hotel: {$empresa}\n"
      . "Cantidad de locales: {$locales}\n"
      . "Consentimiento LOPDP Ecuador: Aceptado\n\n"
      . "Qué quiere resolver primero:\n"
      . "--------------------------------------------------------------------\n"
      . "{$reto}\n\n"
      . "--------------------------------------------------------------------\n"
      . "Responde directamente a este correo para escribir a {$nombre} ({$correo}).\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Management Gourmet Web <no-reply@managementgourmet.com>',
    "Reply-To: {$nombre} <{$correo}>",
    'X-Mailer: ManagementGourmet-SiteGround-PHP',
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode([
        'ok' => true,
        'message' => 'Tu consulta fue enviada directamente a ecuador@managementgourmet.com.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'El servidor de correo no pudo completar el envío automático. Puedes enviar por WhatsApp o correo directo.'
    ]);
}
