import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { index as portal } from '@/routes/colonies';
import { store } from '@/routes/login';

export default function Login() {
    const form = useForm({ email: '', password: '' });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post(store.url(), { onFinish: () => form.reset('password') });
    }

    return (
        <main className="grid min-h-dvh place-items-center bg-sky-50 px-4 py-8 dark:bg-slate-950">
            <Head title="Acceso del personal" />
            <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <img
                    src="/assets/colonias/logo.png"
                    alt="Municipalidad de Fray Mamerto Esquiú"
                    className="mb-6 max-h-16 w-auto"
                />
                <h1 className="text-2xl font-bold">Acceso del personal</h1>
                <form className="mt-6 grid gap-4" onSubmit={submit}>
                    <div className="grid gap-2">
                        <label htmlFor="email" className="font-medium">
                            Correo electrónico
                        </label>
                        <Input
                            id="email"
                            type="email"
                            autoComplete="username"
                            autoCapitalize="none"
                            required
                            className="min-h-11"
                            aria-invalid={Boolean(form.errors.email)}
                            aria-describedby={
                                form.errors.email ? 'email-error' : undefined
                            }
                            value={form.data.email}
                            onChange={(event) =>
                                form.setData('email', event.target.value)
                            }
                        />
                        {form.errors.email && (
                            <p
                                id="email-error"
                                role="alert"
                                className="text-sm text-destructive"
                            >
                                {form.errors.email}
                            </p>
                        )}
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="password" className="font-medium">
                            Contraseña
                        </label>
                        <Input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="min-h-11"
                            aria-invalid={Boolean(form.errors.password)}
                            aria-describedby={
                                form.errors.password
                                    ? 'password-error'
                                    : undefined
                            }
                            value={form.data.password}
                            onChange={(event) =>
                                form.setData('password', event.target.value)
                            }
                        />
                        {form.errors.password && (
                            <p
                                id="password-error"
                                role="alert"
                                className="text-sm text-destructive"
                            >
                                {form.errors.password}
                            </p>
                        )}
                    </div>
                    <Button className="min-h-11" disabled={form.processing}>
                        Ingresar
                    </Button>
                </form>
                <Link
                    href={portal()}
                    className="mt-5 inline-flex min-h-11 items-center text-sm underline"
                >
                    Volver al portal
                </Link>
            </div>
        </main>
    );
}
