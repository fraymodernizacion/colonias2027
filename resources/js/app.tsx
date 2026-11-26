import { createInertiaApp } from '@inertiajs/react';
import StaffLayout from '@/layouts/staff-layout';

const appName = import.meta.env.VITE_APP_NAME || 'Colonias de Verano';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) =>
        name === 'colonies/admin' || name === 'colonies/staff-form'
            ? StaffLayout
            : null,
    strictMode: true,
    progress: { color: '#0369a1' },
});
