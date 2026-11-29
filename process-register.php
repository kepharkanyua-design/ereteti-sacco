<?php
// POST keeps membership details out of the address bar and sends them in the form request.
$page_title = 'Application received';
include 'includes/header.php';

$routes = ['1' => 'Kiserian', '2' => 'Ngong', '3' => 'Rongai'];

echo '<main>';
if (isset($_POST['first_name'])) {
  $first = $_POST['first_name'];
  $last = $_POST['last_name'];
  $phone = $_POST['phone'];
  $route = $routes[$_POST['route']];

  echo '<h2>Thank you, ' . $first . ' ' . $last . '</h2>';
  echo '<p>We have your application to join the ' . $route . ' route.</p>';
  echo '<p>The office will call you on ' . $phone . ' when your member number is ready.</p>';
} else {
  echo '<h2>No application</h2>';
  echo '<p>This page answers the membership form. ';
  echo '<a href="register.php">Fill it in first.</a></p>';
}

echo '<h2>Fields received</h2>';
echo '<ul>';
foreach ($_POST as $field => $value) {
  echo '<li>' . $field . ': ' . $value . '</li>';
}
echo '</ul>';
echo '</main>';

include 'includes/footer.php';
?>
