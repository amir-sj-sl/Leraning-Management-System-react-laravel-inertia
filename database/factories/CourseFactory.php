<?php

namespace Database\Factories;

use App\Enums\CourseStatus;
use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Course>
 */
class CourseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $seed = rand(110, 190);
        return [
            'name' => fake()->words(3, true),
            'image_url' => 'https://picsum.photos/id/'.$seed.'/600/300',
            'description' => fake()->realText(300),
            'price' => fake()->randomFloat(2, 10, 1000),
            'category_id' => Category::inRandomOrder()->first()->id,
            'owner_id' => User::inRandomOrder()->first()->id,
            'status' => fake()->randomElement([
                CourseStatus::Published->value,
                CourseStatus::Draft->value,
                CourseStatus::Inactive->value
            ]),
        ];
    }
}
