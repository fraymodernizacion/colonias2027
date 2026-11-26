<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;

test('the staff can sign in and sign out of the standalone portal', function () {
    $staff = User::factory()->staff()->create();

    $this->get(route('admin.colonies.index'))->assertRedirect(route('login'));
    $this->get(route('login'))
        ->assertInertia(fn (Assert $page) => $page->component('auth/login'));

    $this->post(route('login.store'), ['email' => $staff->email, 'password' => 'password'])
        ->assertRedirect(route('admin.colonies.index'));
    $this->assertAuthenticatedAs($staff);
    $this->get(route('admin.colonies.index'))->assertOk();

    $this->post(route('logout'))->assertRedirect('/');
    $this->assertGuest();
});

test('public registration cannot grant access to the staff panel', function () {
    $this->get('/register')->assertNotFound();
    $this->post('/register', [
        'email' => 'particular@example.test',
        'name' => 'Particular',
        'password' => 'Una contraseña de prueba',
        'is_colony_staff' => true,
    ])->assertNotFound();
    $this->assertDatabaseCount('users', 0);
});

test('the console can provision a staff account with a hashed password', function () {
    $this->artisan('colonias:crear-usuario', ['email' => 'PERSONAL@example.test', 'nombre' => 'Personal'])
        ->expectsQuestion('Contraseña de al menos 12 caracteres', 'Contraseña de prueba')
        ->expectsQuestion('Repetí la contraseña', 'Contraseña de prueba')
        ->assertSuccessful();

    $staff = User::where('email', 'personal@example.test')->sole();
    expect($staff->is_colony_staff)->toBeTrue()
        ->and(Hash::check('Contraseña de prueba', $staff->password))->toBeTrue();
});
