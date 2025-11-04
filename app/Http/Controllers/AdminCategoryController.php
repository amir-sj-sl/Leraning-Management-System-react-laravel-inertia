<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Course;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminCategoryController extends Controller
{
    public function index (Request $request)
    {
        $sortField = $request->input('sortField', 'id');
        $sortDirection = $request->input('sortDirection', 'asc');
        $search = $request->input('search');
        $categories = Category::where('name', 'LIKE', '%'.$search.'%')
                                ->withCount('courses')
                                ->orderBy($sortField, $sortDirection)
                                ->paginate(15)
                                ->withQueryString();
        return Inertia::render('admin/course/category/index', ['categories' => $categories, 'sortField' => $sortField, 'sortDirection' => $sortDirection]);
    }

    public function show ($id)
    {
        $category = Category::findOrFail($id);
        $courses = Course::where('category_id', $id)->paginate(15);
        return Inertia::render('admin/course/category/show', ['category' => $category, 'courses' => $courses]);
    }

    public function create ()
    {
        return Inertia::render('admin/course/category/create');
    }

    public function store (Request $request)
    {$validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
        ]);
        Category::create($validated);

        return redirect()->route('admin.category.index')->with('success', 'Category Created Successefuly');
        // dd($request->all());
    }

    public function edit ($id)
    {
        $category = Category::findOrFail($id);
        return Inertia::render('admin/course/category/edit', ['category' => $category]);
    }

    public function update (Request $request, $id)
    {
        $category = Category::findOrFail($id);
        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
        ]);

        $category->update($validated);

        return redirect()->route('admin.category.index')->with('success', 'Category Edited Successefuly');
    }

    public function destroy ($id)
    {
        $category = Category::findOrFail($id);

        $category->delete();
        return redirect()->route('admin.category.index')->with('success', 'category Deleted Successefuly');
    }
}
