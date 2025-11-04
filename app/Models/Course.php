<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Model;
use App\Models\Category;
use App\Models\Lesson;

class Course extends Model
{
    /** @use HasFactory<\Database\Factories\CourseFactory> */
    use HasFactory;
    use SoftDeletes;

    protected $fillable = ['name', 'image_url', 'description', 'owner_id', 'category_id', 'price', 'status'];

    public function category () {
        return $this->belongsTo(Category::class);
    } 

    public function lessons () {
        return $this->hasMany(Lesson::class);
    }

    public function owner () {
        return $this->belongsTo(User::class, 'owner_id');
    }

    /* public function users () {
        return $this->hasMany(User::class, 'enrollments');
    } */

    public function enrollments () {
        return $this->hasMany(Enrollment::class);
    }

    public function payments () {
        return $this->hasMany(Payment::class);
    }

}
