<?php
namespace App\Services\Favorite;

use Illuminate\Http\Request;

use Illuminate\Http\JsonResponse;

use App\Models\Product;

use App\Services\Bitrix24\Bitrix24Service;


class FavoriteService 
{
    public function store(Request $request, Product $product): JsonResponse
    {
        $user = $request->user();
        
        if ($user->favorites()->where('product_id', $product->id)->exists()) {
            return response()->json([
                'message' => 'Товар уже в избранном',
            ], 400);
        }
        
        $user->favorites()->attach($product->id);
        
        return response()->json([
            'message' => 'Товар добавлен в избранное',
            'data' => $product,
        ], 201);
    }

    public function destroy(Request $request, Product $product): JsonResponse
    {
        $user = $request->user();
        
        if (!$user->favorites()->where('product_id', $product->id)->exists()) {
            return response()->json([
                'message' => 'Товар не в избранном',
            ], 404);
        }
        
        $user->favorites()->detach($product->id);
        
        return response()->json([
            'message' => 'Товар удален из избранного',
        ]);
    }
}