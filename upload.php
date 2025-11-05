<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$targetDir = "uploads/";
$targetFile = $targetDir . basename($_FILES["fileToUpload"]["name"]);
$uploadOk = 1;

// Check if file already exists
if (file_exists($targetFile)) {
  echo "Sorry, file already exists.<br>";
  $uploadOk = 0;
}

// Optional: limit file size (5MB)
if ($_FILES["fileToUpload"]["size"] > 5.0000E+9) {
  echo "Sorry, your file is too large.<br>";
  $uploadOk = 0;
}

// Optional: allow only certain file types
$allowedTypes = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'mp4', 'mkv'];
$fileType = strtolower(pathinfo($targetFile, PATHINFO_EXTENSION));
if (!in_array($fileType, $allowedTypes)) {
  echo "Only JPG, PNG, GIF, MP4, MKV and PDF files are allowed.<br>";
  $uploadOk = 0;
}

// Try to upload if everything is okay
if ($uploadOk == 0) {
  echo "Sorry, your file was not uploaded.<br>";
} else {
  if (move_uploaded_file($_FILES["fileToUpload"]["tmp_name"], $targetFile)) {
    echo "The file <b>" . htmlspecialchars(basename($_FILES["fileToUpload"]["name"])) . "</b> has been uploaded.<br>";
    echo '<a href="upload.html">Upload another file</a> | <a href="download.php">Go to Downloads</a>';
  } else {
    echo "Sorry, there was an error uploading your file.<br>";
  }
}
?>
