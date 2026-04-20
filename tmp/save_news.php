<?php
// save_news.php
$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['date']) || !isset($data['title'])) {
    http_response_code(400);
    echo "データが足りないよ！";
    exit;
}

$filename = "news.json";

// Load existing news
$news = [];
if (file_exists($filename)) {
    $json = file_get_contents($filename);
    $news = json_decode($json, true);
}

// Add new item
$news[] = $data;

// Save updated news list
file_put_contents($filename, json_encode($news, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

echo "保存できたよ〜！♡";
?>
