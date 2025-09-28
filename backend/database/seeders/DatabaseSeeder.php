<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create 6 trainers with the same display data to match the Figma look & feel
        for ($i = 0; $i < 6; $i++) {
            User::factory()->create([
                'role' => 'trainer',
                'first_name' => 'Zaid',
                'last_name' => 'Benadra',
                'email' => 'contact.benadra' . $i . '@gmail.com',
                'phone' => '+212708040447',
                'assigned_trainings' => 4,
                'role_label' => null,
                'joined_at' => '2025-08-10',
                'password' => null,
                'email_verified_at' => null,
            ]);
        }

        // Create 6 admins mirroring the Figma
        for ($i = 6; $i < 12; $i++) {
            User::factory()->create([
                'role' => 'admin',
                'first_name' => 'Zaid',
                'last_name' => 'Benadra',
                'email' => 'contact.benadra' . $i . '@gmail.com',
                'phone' => '+212708040447',
                'assigned_trainings' => null,
                'role_label' => $i === 6 ? 'RAcfAcrent handicap' : 'Role Name',
                'joined_at' => '2025-08-10',
                'password' => null,
                'email_verified_at' => null,
            ]);
        }
    }
}
