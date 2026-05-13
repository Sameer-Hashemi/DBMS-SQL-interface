<?php
// query.php
// Setup for your DBMS Demo using XAMPP
// 1. Move this file to your XAMPP htdocs folder (e.g., C:\xampp\htdocs\query.php)
// 2. Ensure MySQL is running and your 'food_delivery' database exists.

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle Preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database Connection String
$host = "localhost";
$user = "root"; // Default XAMPP username
$password = ""; // Default XAMPP password is empty
$database = "food_delivery";

// Connect to MySQL
$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    echo json_encode(["error" => "Database connection failed: " . $conn->connect_error]);
    exit();
}

// Get the raw POST data containing the SQL query
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['query']) || empty(trim($data['query']))) {
    echo json_encode(["error" => "No SQL query provided."]);
    exit();
}

$sql = trim($data['query']);

// Execute the query
$result = $conn->query($sql);

if ($result === false) {
    // If the query fails, return the MySQL error string
    echo json_encode(["error" => $conn->error]);
} else {
    // If it's a SELECT query, return the rows
    if ($result instanceof mysqli_result) {
        $rows = [];
        while ($row = $result->fetch_assoc()) {
            $rows[] = $row;
        }
        echo json_encode($rows);
    } else {
        // For INSERT/UPDATE/DELETE queries, return success status
        echo json_encode([["Status" => "Query executed successfully. Rows affected: " . $conn->affected_rows]]);
    }
}

$conn->close();
?>
