<?php

// Handle GET requests
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Send a JSON response
    header('Content-Type: application/json');
    echo json_encode(['message' => 'Hello from PHP API!']);
} else {
    // Handle other request methods
    header('Content-Type: text/plain');
    http_response_code(405);
    echo 'Method not allowed';
}