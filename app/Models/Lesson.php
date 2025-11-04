<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    /** @use HasFactory<\Database\Factories\LessonFactory> */
    use HasFactory;
    use SoftDeletes;

    protected $fillable = ['name', 'order', 'description', 'course_id', 'content'];

    public function course () {
        $this->belongsTo(Course::class);
    } 
}
