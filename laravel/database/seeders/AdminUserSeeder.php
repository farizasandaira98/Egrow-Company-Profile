<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use App\Models\User;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('ADMIN_EMAIL', 'admin@ergrow.test');
        $password = env('ADMIN_PASSWORD', 'changeme123');
        $name = env('ADMIN_NAME', 'Ergrow Admin');

        $user = User::updateOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => Hash::make($password),
                'role' => 'super_admin',
                'status' => 'active',
                'remember_token' => Str::random(10),
            ]
        );

        $this->command?->info("Super admin: {$user->email}");
    }
}
