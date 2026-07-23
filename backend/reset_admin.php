<?php
require 'vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$admin = App\Models\User::where('role', 'admin')->first();
if ($admin) {
    echo "Found Admin: " . $admin->email . "\n";
    $admin->password = Illuminate\Support\Facades\Hash::make('admin123');
    $admin->save();
    echo "Password reset to 'admin123' successfully.\n";
} else {
    echo "Admin user not found, creating one...\n";
    $admin = App\Models\User::create([
        'name' => 'Admin User',
        'email' => 'admin@cricket.com',
        'password' => Illuminate\Support\Facades\Hash::make('admin123'),
        'role' => 'admin',
        'status' => 'active',
    ]);
    echo "Admin created successfully.\n";
}
