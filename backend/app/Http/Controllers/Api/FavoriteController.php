<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

use App\Services\Favorite\FavoriteService;

class FavoriteController extends Controller
{
    public function __construct(
        private FavoriteService $favoriteService,
    ){}

    public function index(Request $request): JsonResponse
    {
        $favorites = $request->user()->favorites()->paginate(10);
        
        return response()->json([
            'data' => $favorites->items(),
        ]);
    }

    public function store(Request $request, Product $product): JsonResponse
    {

        return $this->favoriteService->store($request, $product);

    }

    public function destroy(Request $request, Product $product): JsonResponse
    {

        return $this->favoriteService->destroy($request, $product);

    }
} 