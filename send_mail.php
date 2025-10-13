<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name    = htmlspecialchars($_POST['name']);
    $email   = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    $to      = "info@aluset.mk";  
    $subject = "Mesazh i ri nga Kontakti ALUSET";
    $body    = "Emri: $name\nEmail: $email\n\nMesazhi:\n$message";
    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
        header("Location: thank-you.html"); // ridrejtim te faqja e falënderimit
        exit();
    } else {
        echo "<h2 style='color:red; text-align:center;'>Na vjen keq! Mesazhi nuk u dërgua. Provo përsëri.</h2>";
    }
}
?>