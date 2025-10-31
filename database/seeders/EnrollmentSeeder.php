<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class EnrollmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courses = Course::all();
        $students = User::where('role', 'student')->get();
    
        foreach ($students as $student) {
            $enrollmentCount = rand(1, 5);
            foreach ($courses->random($enrollmentCount) as $course) {
                Enrollment::create([
                    'user_id' => $student->id,
                    'course_id' => $course->id,
                    'price' => $course->price,
                    'status' => 'active',
                    'progress' => rand(0, 100),
                    'created_at' => fake()->dateTimeBetween($student->created_at),
                ]);
            }
        }
    }
}
