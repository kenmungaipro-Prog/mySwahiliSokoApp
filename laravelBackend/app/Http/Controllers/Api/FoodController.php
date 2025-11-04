<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Food;

class FoodController extends Controller
{
    // Get all foods
    public function index()
    {
        return response()->json(Food::all());
    }

    // Get a single food item
    public function show($id)
    {
        $food = Food::find($id);
        if (!$food) {
            return response()->json(['message' => 'Food not found'], 404);
        }
        return response()->json($food);
    }

    // Store a new food item
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'price' => 'required|numeric',
            'description' => 'nullable|string',
            'image' => 'nullable|string',
        ]);

        $food = Food::create($validated);
        return response()->json($food, 201);
    }

    // Update an existing food item
    public function update(Request $request, $id)
    {
        $food = Food::find($id);
        if (!$food) {
            return response()->json(['message' => 'Food not found'], 404);
        }

        $food->update($request->all());
        return response()->json($food);
    }

    // Delete a food item
    public function destroy($id)
    {
        $food = Food::find($id);
        if (!$food) {
            return response()->json(['message' => 'Food not found'], 404);
        }

        $food->delete();
        return response()->json(['message' => 'Food deleted successfully']);
    }
}
