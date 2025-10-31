<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Database\Seeders\CategorySeeder;
use Database\Seeders\CourseSeeder;


class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory(50)->create([
            'role' => \App\Enums\UserRole::Student->value,
            'created_at' => fake()->dateTimeBetween('-1 year')
        ]);
        
        User::factory(2)->create([
            'role' => \App\Enums\UserRole::Teacher->value,
            'created_at' => fake()->dateTimeBetween('-1 year')
        ]);

        $this->call([
            CategorySeeder::class,
            CourseSeeder::class,
            LessonSeeder::class,
            PaymentSeeder::class,
            EnrollmentSeeder::class,
        ]);
    }

}
