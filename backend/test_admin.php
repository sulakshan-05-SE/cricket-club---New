<?php
require 'vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
$admin = App\Models\User::where('role', 'admin')->first();
if ($admin) {
    echo "Admin Email: " . $admin->email . "\n";
    echo "Admin Password Hash: " . $admin->password . "\n";
} else {
    echo "NO ADMIN FOUND\n";
}
