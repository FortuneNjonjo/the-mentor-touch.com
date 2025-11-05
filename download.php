<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$dir = "uploads/";
$files = scandir($dir);

echo "<h2>Available Downloads</h2>";

foreach ($files as $file) {
  if ($file != "." && $file != "..") {
    echo "<a href='uploads/$file' download>$file</a><br>";
  }
}

echo '<p><a href="index.html">Back to Home</a> | <a href="upload.html">Upload Files</a></p>';
?>
