function formatDuration(seconds) {
    if (!seconds) return '—';
    if (seconds < 60) return `${seconds}s`;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
}

function Card({ label, value, sub, change }) {
    const positive = change > 0;
    const neutral = change === 0 || change === undefined;

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <p className="text-sm text-gray-500 font-medium">{label}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
            {sub && <p className="mt-1 text-sm text-gray-400">{sub}</p>}
            {change !== undefined && (
                <p className={`mt-2 text-sm font-medium ${neutral ? 'text-gray-400' : positive ? 'text-emerald-600' : 'text-red-500'}`}>
                    {neutral ? '=' : positive ? `↑ ${change}%` : `↓ ${Math.abs(change)}%`}
                    <span className="text-gray-400 font-normal"> vs mes anterior</span>
                </p>
            )}
        </div>
    );
}

export default function KpiCards({ kpis }) {
    return (
        <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Resumen</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <Card
                    label="Visitas hoy"
                    value={kpis.today_visits.toLocaleString()}
                    sub={`${kpis.today_unique.toLocaleString()} únicos`}
                />
                <Card
                    label="Esta semana"
                    value={kpis.week_visits.toLocaleString()}
                />
                <Card
                    label="Este mes"
                    value={kpis.month_visits.toLocaleString()}
                    change={kpis.month_change}
                />
                <Card
                    label="Tiempo medio"
                    value={formatDuration(kpis.avg_duration)}
                    sub="por página"
                />
                <Card
                    label="Tasa de rebote"
                    value={`${kpis.bounce_rate}%`}
                    sub="últimos 30 días"
                />
            </div>
        </div>
    );
}
