<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot check — silently succeed for bots
$honeypot = trim((string)($data['website'] ?? ''));
if ($honeypot !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$stripHeaders = static function (string $value): string {
    return trim(str_replace(["\r", "\n"], ' ', $value));
};

$name    = $stripHeaders((string)($data['name'] ?? ''));
$company = $stripHeaders((string)($data['company'] ?? ''));
$email   = $stripHeaders((string)($data['email'] ?? ''));
$focus   = $stripHeaders((string)($data['focus'] ?? 'General Enquiry'));
$budget  = $stripHeaders((string)($data['budget'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please fill in your name, work email, and project details.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

if (strlen($message) > 5000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Message is too long. Please keep it under 5,000 characters.']);
    exit;
}

$recipients = 'sales@zenitosinc.com, info@zenitosinc.com';
$fromEmail  = 'info@zenitosinc.com';
$subject    = 'New Zenitos Enquiry — ' . $focus . ' (' . $name . ')';

$bodyLines = [
    'New website enquiry received from zenitosinc.com',
    '--------------------------------------------------',
    'Name:     ' . $name,
    'Company:  ' . ($company !== '' ? $company : 'Not provided'),
    'Email:    ' . $email,
    'Focus:    ' . $focus,
    'Budget:   ' . ($budget !== '' ? $budget : 'Not specified'),
    '',
    'Project / Workflow Details:',
    $message,
    '',
    '--------------------------------------------------',
    'Sent at:  ' . gmdate('Y-m-d H:i:s') . ' UTC',
];

$body = implode("\r\n", $bodyLines);

$safeReplyName = preg_replace('/[^a-zA-Z0-9 ._\-]/', '', $name) ?: 'Website Visitor';
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Zenitos Website <' . $fromEmail . '>',
    'Reply-To: ' . $safeReplyName . ' <' . $email . '>',
    'X-Mailer: Zenitos-PHP-Mailer',
]);

$sent = @mail($recipients, $subject, $body, $headers, '-f ' . $fromEmail);

if (!$sent) {
    // Fallback without -f flag in case server disables additional_params
    $sent = @mail($recipients, $subject, $body, $headers);
}

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Unable to send email right now. Please email sales@zenitosinc.com directly.',
    ]);
}
