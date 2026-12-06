<?php
/**
 * Réception du formulaire de devis du site (signaone.fr, hébergé chez Hostinger).
 *
 * Le composant Angular QuoteComponent envoie ici un POST (application/x-www-form-urlencoded).
 * Le script vérifie les champs, écarte les robots, puis envoie la demande par email.
 * Réponse JSON : {"ok": true} ou {"ok": false, "error": "..."}.
 */

declare(strict_types=1);

// Adresse qui reçoit les demandes, et expéditeur des emails (boîte du domaine,
// pour que l'email ne soit pas rejeté comme usurpation par les serveurs de messagerie).
const DESTINATAIRE = 'contact@signaone.fr';
const EXPEDITEUR = 'contact@signaone.fr';

// Délai minimal (secondes) entre l'affichage du formulaire et l'envoi : un humain met plus longtemps.
const DELAI_MINIMAL = 3;
// Nombre maximal de demandes par adresse IP sur la fenêtre ci-dessous.
const LIMITE_PAR_IP = 5;
const FENETRE_LIMITE = 3600;

const SERVICES = [
    'enseigne-lumineuse' => 'Enseigne lumineuse',
    'signaletique-interieure' => 'Signalétique intérieure',
    'habillage-facade' => 'Habillage de façade',
    'marquage-vehicule' => 'Marquage véhicule',
    'panneau-publicitaire' => 'Panneau publicitaire',
    'lettrage-decoupe' => 'Lettrage découpé',
    'autre' => 'Autre',
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function repondre(int $code, array $donnees): void
{
    http_response_code($code);
    echo json_encode($donnees, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Texte sur une ligne, sans caractères de contrôle, tronqué. */
function ligne(string $nom, int $max): string
{
    $valeur = isset($_POST[$nom]) && is_string($_POST[$nom]) ? $_POST[$nom] : '';
    $valeur = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $valeur) ?? '';
    return mb_substr(trim($valeur), 0, $max);
}

/** Texte sur plusieurs lignes, sans caractères de contrôle autres que les retours à la ligne. */
function texte(string $nom, int $max): string
{
    $valeur = isset($_POST[$nom]) && is_string($_POST[$nom]) ? $_POST[$nom] : '';
    $valeur = str_replace(["\r\n", "\r"], "\n", $valeur);
    $valeur = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', ' ', $valeur) ?? '';
    return mb_substr(trim($valeur), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    repondre(405, ['ok' => false, 'error' => 'method']);
}

// Refuser les envois depuis un autre site (le navigateur envoie toujours Origin sur un POST fetch).
$origine = $_SERVER['HTTP_ORIGIN'] ?? '';
$hote = $_SERVER['HTTP_HOST'] ?? '';
if ($origine !== '' && parse_url($origine, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $hote)) {
    repondre(403, ['ok' => false, 'error' => 'origin']);
}

// Piège anti-spam : champ invisible que seuls les robots remplissent. On répond « succès »
// pour ne pas leur indiquer qu'ils ont été détectés.
if (ligne('bot-field', 200) !== '') {
    repondre(200, ['ok' => true]);
}

// Envoi trop rapide après l'affichage du formulaire : robot.
$affiche = isset($_POST['started-at']) && is_string($_POST['started-at']) ? (int) $_POST['started-at'] : 0;
$maintenant = (int) floor(microtime(true));
if ($affiche <= 0 || $maintenant - intdiv($affiche, 1000) < DELAI_MINIMAL) {
    repondre(200, ['ok' => true]);
}

$nom = ligne('name', 100);
$entreprise = ligne('company', 150);
$email = ligne('email', 200);
$telephone = ligne('phone', 30);
$service = ligne('service', 50);
$message = texte('message', 5000);

if ($nom === '' || $message === '' || $telephone === ''
    || filter_var($email, FILTER_VALIDATE_EMAIL) === false
    || !preg_match('/^[0-9 +().\-]{6,30}$/', $telephone)
    || ($service !== '' && !isset(SERVICES[$service]))) {
    repondre(422, ['ok' => false, 'error' => 'invalid']);
}

// Limite par adresse IP, stockée dans le dossier temporaire du serveur.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'inconnue';
$fichierLimite = sys_get_temp_dir() . '/signaone-devis-' . hash('sha256', $ip) . '.json';
$envois = [];
if (is_file($fichierLimite)) {
    $envois = json_decode((string) @file_get_contents($fichierLimite), true) ?: [];
}
$envois = array_values(array_filter($envois, fn($t) => is_int($t) && $t > $maintenant - FENETRE_LIMITE));
if (count($envois) >= LIMITE_PAR_IP) {
    repondre(429, ['ok' => false, 'error' => 'rate']);
}

$libelleService = $service !== '' ? SERVICES[$service] : 'Non précisé';
$sujet = 'Demande de devis : ' . $nom . ($entreprise !== '' ? ' (' . $entreprise . ')' : '');
$corps = "Nouvelle demande de devis reçue depuis signaone.fr\n\n"
    . "Nom : {$nom}\n"
    . 'Entreprise : ' . ($entreprise !== '' ? $entreprise : 'Non précisée') . "\n"
    . "Email : {$email}\n"
    . "Téléphone : {$telephone}\n"
    . "Service : {$libelleService}\n\n"
    . "Projet :\n{$message}\n\n"
    . '-- ' . "\n" . 'Envoyé le ' . date('d/m/Y à H:i') . " depuis le formulaire du site.\n"
    . "Répondez directement à cet email pour écrire au client.\n";

$entetes = [
    'From' => 'Site Signa One <' . EXPEDITEUR . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
    'X-Mailer' => 'signaone.fr',
];

$envoye = mail(
    DESTINATAIRE,
    '=?UTF-8?B?' . base64_encode($sujet) . '?=',
    $corps,
    $entetes,
    '-f' . EXPEDITEUR
);

if (!$envoye) {
    error_log('devis.php : échec de mail() pour une demande de ' . $email);
    repondre(500, ['ok' => false, 'error' => 'mail']);
}

$envois[] = $maintenant;
@file_put_contents($fichierLimite, json_encode($envois), LOCK_EX);

repondre(200, ['ok' => true]);
