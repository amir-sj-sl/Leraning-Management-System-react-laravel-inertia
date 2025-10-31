<?php

namespace Database\Factories;

use App\Enums\EnrollmentStatus;
use App\Models\Course;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Enrollment>
 */
class EnrollmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'course_id' => Course::inRandomOrder()->first()->id,
            'user_id' => User::where('role', 'student')->inRandomOrder()->first()->id,
            'status' => fake()->randomElement(EnrollmentStatus::cases())->value,
            'progress' => fake()->randomFloat(1, 0, 100),
            'price' => fake()->randomFloat(2, 10, 1000),
        ];
    }
}
