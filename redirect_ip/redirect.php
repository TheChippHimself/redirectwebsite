<?php
// Get IP
$ip = $_SERVER['REMOTE_ADDR'];

// Get user agent (browser + OS)
$user_agent = $_SERVER['HTTP_USER_AGENT'];

// Date & time
$date = date("Y-m-d H:i:s");

// Optional: Get country via free IP API
$country = "Unknown";
$location = "Unknown";
$ip_api = @file_get_contents("http://ip-api.com/json/{$ip}");
if ($ip_api) {
    $ip_info = json_decode($ip_api, true);
    if ($ip_info['status'] == 'success') {
        $country = $ip_info['country'];
        $location = $ip_info['city'] . ", " . $ip_info['regionName'];
    }
}

// Save to file
$log_line = "$date | IP: $ip | Country: $country | Location: $location | Agent: $user_agent" . PHP_EOL;
file_put_contents("click_logs.txt", $log_line, FILE_APPEND);

// Redirect to church website
header("Location: https://bucayaoiemelifchurch.netlify.app/");
exit;
?>