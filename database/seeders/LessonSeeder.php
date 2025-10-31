<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Lesson;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class LessonSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courses = Course::all();
        foreach($courses as $courses) {
             
            $lessonsCount = rand(2,6);
            $order = 1;
            for ($i = 1; $i <= $lessonsCount; $i++) {
                $seed = rand(110, 190);
                Lesson::create([
                    'name' => fake()->word(3, true),
                    'order' => $order,
                    'description' => fake()->realText(100),
                    'course_id' => $courses->id,
                    'content' => 'https://picsum.photos/id/'.$seed.'/600/300',
                ]);
                $order = $order + 1;
            }

            /* $order = 1;
            Lesson::create([
                'name' => fake()->word(3, true),
                'order' => $order,
                'description' => fake()->realText(100),
                'course_id' => Course::inRandomOrder()->first()->id,
                'content' => fake()->realText(200),
            ]);
            $order = $order + 1; */
        }
    }
}
