<?php

namespace App\Http\Controllers\Dev;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Password;

/** Alat uji lupa password. Hanya terdaftar saat APP_ENV=local. */
class ResetLinkController extends Controller
{
    public function create()
    {
        return view('dev.reset-link');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'email'   => 'required|email|exists:users,email',
            'minutes' => 'required|integer|min:0|max:1440',
            'seconds' => 'required|integer|min:0|max:59',
        ]);

        $user  = User::where('email', $data['email'])->firstOrFail();
        $token = Password::createToken($user);

        // Mundurkan waktu pembuatan token agar "umur tautan" bisa diatur
        DB::table(config('auth.passwords.users.table'))
            ->where('email', $user->email)
            ->update(['created_at' => now()->subMinutes((int) $data['minutes'])->subSeconds((int) $data['seconds'])]);

        return view('dev.reset-link', [
            'link' => route('password.reset', ['token' => $token, 'email' => $user->email]),
        ]);
    }
}
