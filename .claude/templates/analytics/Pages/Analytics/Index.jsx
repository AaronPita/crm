import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import KpiCards from './partials/KpiCards';
import VisitsTrend from './partials/VisitsTrend';
import TopPages from './partials/TopPages';
import TrafficSources from './partials/TrafficSources';
import DevicesMap from './partials/DevicesMap';

export default function Analytics({ kpis, trend, pages, sources, devices }) {
    return (
        <AuthenticatedLayout header="Analytics">
            <Head title="Analytics" />

            <div className="py-8 space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Sección 1 — KPIs */}
                <KpiCards kpis={kpis} />

                {/* Sección 2 — Tendencia */}
                <VisitsTrend trend={trend} />

                {/* Sección 3 — Páginas más visitadas */}
                <TopPages pages={pages} />

                {/* Sección 4 y 5 — Fuentes + Dispositivos */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <TrafficSources sources={sources} />
                    <DevicesMap devices={devices} />
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
