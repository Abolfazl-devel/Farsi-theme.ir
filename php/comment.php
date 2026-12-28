<?php
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
  $name = $_POST['name'] ?? '';
  $email = $_POST['email'] ?? '';
  $website = $_POST['website'] ?? '';
  $text = $_POST['text'] ?? '';
  $date = $_POST['date'] ?? '';
  $repalyTo = $_POST['repalyTo'] ?? '';
  $blogName = $_POST['blogName'] ?? '';

  $htmlToSave = '
  <!-- email :' . htmlspecialchars($email) . ' repaly to :' . htmlspecialchars($repalyTo) . ' new-->
   <div class="commentes__single--details">
      <p>' . htmlspecialchars($name) . '</p>
      <p>' . htmlspecialchars($date) . '</p>
      <p>' . htmlspecialchars($text) . '</p>
      <a href="#blog__details--replay">پاسخ دادن</a>
    </div>
    <!-- website :' . htmlspecialchars($website) . 'from :' . htmlspecialchars($blogName) . ' new-->
  ';

  $existingContent = file_exists('../info/comment.txt') ? file_get_contents('../info/comment.txt') : '';
  $newContent = $existingContent . $htmlToSave;
  file_put_contents('../info/comment.txt', $newContent);
}
?>