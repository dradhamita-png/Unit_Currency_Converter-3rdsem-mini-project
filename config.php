<?php

mysqli_report(MYSQLI_REPORT_OFF);

$host     = "127.0.0.1";
$user     = "root";
$password = "";
$database = "convertx_db";
$port     = 3307;   

$conn = @new mysqli($host, $user, $password, $database, $port);

if ($conn->connect_error) {
    header("Content-Type: application/json");
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed: " . $conn->connect_error
    ]);
    exit;
}

$conn->set_charset("utf8mb4");
