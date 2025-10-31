<?php

namespace Database\Factories;

use App\Enums\PaymentStatus;
use App\Models\Course;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Payment>
 */
class PaymentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = fake()->randomElement([
                PaymentStatus::PENDING->value,
                PaymentStatus::COMPLETED->value,
                PaymentStatus::FAILED->value,
                PaymentStatus::REFUNDED->value,
        ]);
            
        return [
            'user_id' => User::where('role', 'student')->inRandomOrder()->first()->id,
            'course_id' => Course::inRandomOrder()->first()->id,
            'amount' => fake()->randomFloat(2, 10, 1000),
            'status' => $status,
            'payment_id' => fake()->unique()->regexify('[A-Za-z0-9]{20}'),
            'gateway' => fake()->randomElement(['stripe', 'paypal']),
            'description' => fake()->realText(20),
            /* 'metadata' => [
                'ip' => fake()->ipv4(),
                'order_id' => fake()->uuid(),
                'note' => fake()->sentence(),
            ], */
            'refunded_at' => $status == 'refunded' ? fake()->dateTime() : null,
        ];
    }
}
