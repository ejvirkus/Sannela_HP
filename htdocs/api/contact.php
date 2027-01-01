<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

// Configuration
const RECIPIENT_EMAIL = 'sannela.info@gmail.com';
const FROM_EMAIL = 'noreply@sannela.ee';
const SITE_FROM_NAME = 'Sannela koduleht';
const COMPANY_NAME = 'Sannela OÜ';
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 900; // 15 minutes

function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_header_value(string $value): string
{
    return trim((string) preg_replace('/[\r\n\0]+/', ' ', $value));
}

function encode_mime_header(string $value): string
{
    $cleaned = clean_header_value($value);
    if ($cleaned === '' || !preg_match('/[^\x20-\x7E]/', $cleaned)) {
        return $cleaned;
    }

    return '=?UTF-8?B?' . base64_encode($cleaned) . '?=';
}

function text_length(string $value): int
{
    if (function_exists('mb_strlen')) {
        return mb_strlen($value, 'UTF-8');
    }

    $count = preg_match_all('/./us', $value);
    return $count === false ? strlen($value) : $count;
}

function normalize_body_text(string $value): string
{
    $normalized = str_replace(["\r\n", "\r", "\0"], ["\n", "\n", ''], $value);
    return trim($normalized);
}

function check_rate_limit(string $ip): bool
{
    $tempDir = rtrim(sys_get_temp_dir(), '/\\');
    if ($tempDir === '' || !is_dir($tempDir) || !is_writable($tempDir)) {
        return true;
    }

    $file = $tempDir . DIRECTORY_SEPARATOR . 'sannela_contact_rate_' . hash('sha256', $ip) . '.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true;
    }

    $allowed = true;
    if (flock($handle, LOCK_EX)) {
        $raw = stream_get_contents($handle);
        $now = time();
        $timestamps = [];

        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $ts) {
                    if (is_int($ts) && ($now - $ts) < RATE_LIMIT_WINDOW_SECONDS) {
                        $timestamps[] = $ts;
                    }
                }
            }
        }

        if (count($timestamps) >= RATE_LIMIT_MAX_REQUESTS) {
            $allowed = false;
        } else {
            $timestamps[] = $now;
            ftruncate($handle, 0);
            rewind($handle);
            fwrite($handle, (string) json_encode($timestamps));
        }

        flock($handle, LOCK_UN);
    }

    fclose($handle);
    return $allowed;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Lubatud on ainult POST päringud.']);
}

// Reject cross-origin browser submissions when Origin header is present
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && $host !== '') {
    $originHost = (string) (parse_url($origin, PHP_URL_HOST) ?? '');
    $requestHost = strtolower((string) preg_replace('/:\d+$/', '', $host));
    $originHostNormalized = strtolower((string) preg_replace('/^www\./', '', $originHost));
    $requestHostNormalized = strtolower((string) preg_replace('/^www\./', '', $requestHost));
    if ($originHostNormalized !== '' && $originHostNormalized !== $requestHostNormalized) {
        respond(403, ['ok' => false, 'error' => 'Päringu allikas ei ole lubatud.']);
    }
}

$contentType = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
$input = [];
if (str_contains($contentType, 'application/json')) {
    $rawBody = file_get_contents('php://input');
    $decoded = is_string($rawBody) ? json_decode($rawBody, true) : null;
    if (!is_array($decoded)) {
        respond(400, ['ok' => false, 'error' => 'Vigane päringu formaat.']);
    }
    $input = $decoded;
} else {
    $input = $_POST;
}

// Honeypot check: pretend success without sending mail
$honeypot = trim((string) ($input['website'] ?? ''));
if ($honeypot !== '') {
    respond(200, ['ok' => true, 'confirmationSent' => true]);
}

$clientIp = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (!check_rate_limit($clientIp)) {
    respond(429, ['ok' => false, 'error' => 'Olete saatnud liiga palju päringuid. Palun proovige mõne aja pärast uuesti.']);
}

$name = normalize_body_text((string) ($input['name'] ?? ''));
$email = clean_header_value((string) ($input['email'] ?? ''));
$phone = normalize_body_text((string) ($input['phone'] ?? ''));
$message = normalize_body_text((string) ($input['message'] ?? ''));

if ($name === '' || text_length($name) > 120) {
    respond(400, ['ok' => false, 'error' => 'Palun sisestage korrektne nimi.']);
}

if ($email === '' || text_length($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(400, ['ok' => false, 'error' => 'Palun sisestage korrektne e-maili aadress.']);
}

if ($phone === '' || text_length($phone) > 40) {
    respond(400, ['ok' => false, 'error' => 'Palun sisestage korrektne telefoninumber.']);
}

if ($message === '' || text_length($message) > 5000) {
    respond(400, ['ok' => false, 'error' => 'Palun sisestage sõnum (kuni 5000 tähemärki).']);
}

$safeNameHeader = clean_header_value($name);
$safeEmailHeader = clean_header_value($email);
$timestamp = date('d.m.Y H:i');

// 1. Send notification email to Sannela
$adminSubject = encode_mime_header('Uus päring kodulehelt: ' . $safeNameHeader);
$adminHeaders = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . encode_mime_header(SITE_FROM_NAME) . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . $safeEmailHeader,
]);

$adminBody = implode("\n", [
    'Uus päring Sannela kodulehelt',
    '-----------------------------',
    'Aeg: ' . $timestamp,
    'Nimi: ' . $name,
    'E-mail: ' . $email,
    'Telefoninumber: ' . $phone,
    '',
    'Sõnum:',
    $message,
    '',
]);

$adminSent = mail(RECIPIENT_EMAIL, $adminSubject, $adminBody, $adminHeaders);
if (!$adminSent) {
    error_log('Sannela contact form: failed to send inquiry email to ' . RECIPIENT_EMAIL);
    respond(500, [
        'ok' => false,
        'error' => 'Päringu saatmine ebaõnnestus. Palun kirjutage meile otse aadressil ' . RECIPIENT_EMAIL . '.',
    ]);
}

// 2. Send confirmation email to the visitor
$confirmSubject = encode_mime_header('Aitäh päringu eest! - ' . COMPANY_NAME);
$confirmHeaders = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . encode_mime_header(COMPANY_NAME) . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . encode_mime_header(COMPANY_NAME) . ' <' . RECIPIENT_EMAIL . '>',
]);

$confirmBody = implode("\n", [
    'Tere ' . $name . '!',
    '',
    'Aitäh, et võtsite meiega ühendust. Oleme Teie päringu kätte saanud ja võtame Teiega peagi ühendust.',
    '',
    'Teie saadetud info:',
    'Telefoninumber: ' . $phone,
    'Sõnum:',
    $message,
    '',
    'Kui soovite midagi täpsustada, vastake julgelt sellele kirjale või kirjutage aadressil ' . RECIPIENT_EMAIL . '.',
    '',
    'Lugupidamisega,',
    COMPANY_NAME,
    'https://sannela.ee',
    '',
]);

$confirmSent = mail($safeEmailHeader, $confirmSubject, $confirmBody, $confirmHeaders);
if (!$confirmSent) {
    error_log('Sannela contact form: inquiry sent, but confirmation email failed for ' . $safeEmailHeader);
}

respond(200, ['ok' => true, 'confirmationSent' => $confirmSent]);
