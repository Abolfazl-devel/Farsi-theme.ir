<?php
ini_set('session.cookie_secure', 1);
ini_set('session.cookie_httponly', 1);
ini_set('session.gc_maxlifetime', 3600);

session_start();


if (isset($_SESSION['IP']) && isset($_SESSION['USER_AGENT'])) {
    if ($_SESSION['IP'] !== $_SERVER['REMOTE_ADDR'] || $_SESSION['USER_AGENT'] !== $_SERVER['HTTP_USER_AGENT']) {
        session_unset();
        session_destroy();
        echo "Session hijacking attempt detected!";
        exit();
    }
}

if (!isset($_SESSION['IP']) || !isset($_SESSION['USER_AGENT'])) {
    $_SESSION['IP'] = $_SERVER['REMOTE_ADDR'];
    $_SESSION['USER_AGENT'] = $_SERVER['HTTP_USER_AGENT'];
}

$users = [
    'Abolfazl Abbasi' => [
        'password' => '$2y$14$XRU/CGzp5qYBpxHetgjVju3CTEzWFMC2/w.DjDA5beVADuTi9C0Lq',
        'name' => 'Abolfazl Abbasi'
    ]
];

$username = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';

if (isset($_SESSION['last_failed_attempt']) && time() - $_SESSION['last_failed_attempt'] < 3600) {
    if (isset($_SESSION['failed_attempts']) && $_SESSION['failed_attempts'] >= 3) {
        echo "blocked";
        exit();
    }
} else {
    $_SESSION['failed_attempts'] = 0;
}

if (isset($users[$username]) && password_verify($password, $users[$username]['password'])) {
    session_regenerate_id(delete_old_session: true);

    $_SESSION['username'] = $username;
    $_SESSION['name'] = $users[$username]['name'];

    $_SESSION['failed_attempts'] = 0;

    header(header: "Location: ../inbox.php");
} else {
    $_SESSION['failed_attempts'] = ($_SESSION['failed_attempts'] ?? 0) + 1;
    $_SESSION['last_failed_attempt'] = time();

    echo "false";
    exit();
}