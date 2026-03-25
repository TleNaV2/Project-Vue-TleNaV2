<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
include 'condb.php';

$input = json_decode(file_get_contents('php://input'), true);

if(!$input || !isset($input['emp_id'])) {
    echo json_encode(["success" => false, "message" => "Invalid input"]);
    exit;
}

try {
    $stmt = $conn->prepare("DELETE FROM employees WHERE emp_id = ?");
    $stmt->execute([$input['emp_id']]);
    echo json_encode(["success" => true]);
} catch(PDOException $e) {
    echo json_encode(["success" => false, "message" => $e->getMessage()]);
}
?>