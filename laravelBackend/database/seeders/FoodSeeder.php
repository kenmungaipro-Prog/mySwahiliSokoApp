<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Food;

class FoodSeeder extends Seeder
{
    public function run(): void
    {
        Food::insert([
            [
                'name' => 'Ugali and Sukuma Wiki',
                'description' => 'Traditional Kenyan dish made of maize flour and collard greens.',
                'price' => 150.00,
                'image' => 'ugali_sukuma.jpg',
                'category' => 'Local Dishes',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Chapati and Beans',
                'description' => 'Soft chapati served with deliciously cooked beans.',
                'price' => 120.00,
                'image' => 'chapati_beans.jpg',
                'category' => 'Local Dishes',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Pilau',
                'description' => 'Spiced rice dish popular along the Kenyan coast.',
                'price' => 200.00,
                'image' => 'pilau.jpg',
                'category' => 'Rice Dishes',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
