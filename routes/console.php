<?php

use App\Models\User;
use Illuminate\Foundation\Console\ClosureCommand;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

Artisan::command('colonias:crear-usuario {email} {nombre}', function (): int {
    /** @var ClosureCommand $this */
    $email = $this->argument('email');
    $name = $this->argument('nombre');

    $input = [
        'email' => is_string($email) ? Str::lower(trim($email)) : $email,
        'name' => is_string($name) ? trim($name) : $name,
    ];

    $validator = Validator::make($input, [
        'email' => ['required', 'email', 'max:255', 'unique:users,email'],
        'name' => ['required', 'string', 'max:255'],
    ]);

    if ($validator->fails()) {
        foreach ($validator->errors()->all() as $error) {
            $this->error($error);
        }

        return 1;
    }

    $password = $this->secret('Contraseña de al menos 12 caracteres');
    $confirmation = $this->secret('Repetí la contraseña');

    if (! is_string($password) || Str::length($password) < 12 || $password !== $confirmation) {
        $this->error('La contraseña debe tener al menos 12 caracteres y coincidir con la confirmación.');

        return 1;
    }

    $user = new User([...$input, 'password' => $password]);
    $user->is_colony_staff = true;
    $user->save();

    $this->info('Cuenta del personal creada.');

    return 0;
})->purpose('Crea una cuenta para administrar Colonias');
