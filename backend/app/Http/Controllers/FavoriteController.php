<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use App\Models\Product;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $favorites = Favorite::with('product')
            ->where('user_id', $user->id)
            ->get()
            ->pluck('product')
            ->filter()
            ->values();

        return response()->json($favorites);
    }

    public function toggle(Request $request)
    {
        $user = $request->user();

        $data = $request->validate([
            'product_id' => 'required|uuid|exists:products,id',
        ]);

        $favorite = Favorite::where('user_id', $user->id)
            ->where('product_id', $data['product_id'])
            ->first();

        if ($favorite) {
            $favorite->delete();
        } else {
            Favorite::create([
                'user_id' => $user->id,
                'product_id' => $data['product_id'],
            ]);
        }

        // Return updated favorites list with full product payloads
        $favorites = Favorite::with('product')
            ->where('user_id', $user->id)
            ->get()
            ->pluck('product')
            ->filter()
            ->values();

        return response()->json($favorites);
    }
}


