<x-guest-layout>
    <h1 class="font-bold text-lg mb-1">Alat Uji Lupa Password</h1>
    <p class="text-sm text-gray-600 mb-4">Membuat tautan reset dengan umur tertentu (masa berlaku {{ config('auth.passwords.users.expire') }} menit). Hanya untuk lingkungan local.</p>

    <form method="POST" action="{{ route('dev.reset-link.store') }}" class="space-y-3">
        @csrf
        <div>
            <x-input-label for="email" value="Email akun" />
            <x-text-input id="email" name="email" type="email" class="block w-full" :value="old('email', request('email'))" required />
            <x-input-error :messages="$errors->get('email')" />
        </div>
        <div class="flex gap-3">
            <div>
                <x-input-label for="minutes" value="Umur (menit)" />
                <x-text-input id="minutes" name="minutes" type="number" min="0" max="1440" class="block w-full" :value="request('minutes', 0)" required />
            </div>
            <div>
                <x-input-label for="seconds" value="Umur (detik)" />
                <x-text-input id="seconds" name="seconds" type="number" min="0" max="59" class="block w-full" :value="request('seconds', 0)" required />
            </div>
        </div>
        <x-primary-button>Buat tautan</x-primary-button>
    </form>

    @isset($link)
        <p class="mt-4 text-sm break-all">Tautan: <a id="reset-link" class="underline text-indigo-600" href="{{ $link }}">{{ $link }}</a></p>
    @endisset
</x-guest-layout>
