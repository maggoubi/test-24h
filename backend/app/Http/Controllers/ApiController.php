<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class ApiController extends Controller
{
    public function stats()
    {
        return response()->json([
            'trainer' => User::where('role', 'trainer')->count(),
            'admin' => User::where('role', 'admin')->count(),
        ]);
    }

    public function trainers(Request $request)
    {
        $items = User::where('role', 'trainer')->orderBy('id', 'asc')->get();
        return response()->json(['data' => $items]);
    }

    public function admins(Request $request)
    {
        $items = User::where('role', 'admin')->orderBy('id', 'asc')->get();
        return response()->json(['data' => $items]);
    }
}
