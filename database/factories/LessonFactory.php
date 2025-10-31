<?php

namespace Database\Factories;

use App\Models\Course;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Lesson>
 */
class LessonFactory extends Factory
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
            'name' => fake()->word(3, true),
            'order' => fake()->integer(),
            'description' => fake()->realText(100),
            'content' => 'https://picsum.photos/id/'.$seed.'/600/300',
            'course_id' => Course::inRandomOrder()->first()->id,
        ];
    }
}
