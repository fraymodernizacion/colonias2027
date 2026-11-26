import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { Button } from '@/components/ui/button';
import { logout } from '@/routes';
import { index as staffHome } from '@/routes/admin/colonies';
import { index as portal } from '@/routes/colonies';

export default function StaffLayout({ children }: PropsWithChildren) {
    return (
        <>
            <header className="border-b border-border bg-background print:hidden">
                <nav
                    aria-label="Panel de Colonias"
                    className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-3 sm:px-6"
                >
                    <Link
                        href={staffHome()}
                        className="flex items-center gap-3"
                    >
                        <img
                            src="/assets/colonias/logo.png"
                            alt=""
                            className="max-h-10 w-auto"
                        />
                        <span className="font-semibold">Panel de Colonias</span>
                    </Link>
                    <div className="flex flex-wrap items-center gap-x-1">
                        <Button asChild variant="ghost" className="min-h-11">
                            <Link href={portal()}>Portal público</Link>
                        </Button>
                        <Button asChild variant="ghost" className="min-h-11">
                            <Link href={logout()} as="button">
                                Cerrar sesión
                            </Link>
                        </Button>
                    </div>
                </nav>
            </header>
            <main className="mx-auto max-w-7xl">{children}</main>
        </>
    );
}
