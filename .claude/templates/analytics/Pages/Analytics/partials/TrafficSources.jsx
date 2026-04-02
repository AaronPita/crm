import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const SOURCE_LABELS = {
    direct:   'Directo',
    organic:  'Búsqueda orgánica',
    social:   'Redes sociales',
    referral: 'Referral',
    email:    'Email',
};

const SOURCE_COLORS = {
    direct:   '#6366f1',
    organic:  '#10b981',
    social:   '#f59e0b',
    referral: '#3b82f6',
    email:    '#ec4899',
};

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 text-sm">
            <p className="font-medium" style={{ color: payload[0].payload.fill }}>
                {SOURCE_LABELS[payload[0].name] ?? payload[0].name}
            </p>
            <p className="text-gray-600">{payload[0].value.toLocaleString()} visitas</p>
        </div>
    );
};

export default function TrafficSources({ sources }) {
    const pieData = sources.by_source.map(s => ({
        name:  s.source,
        value: s.visits,
        fill:  SOURCE_COLORS[s.source] ?? '#d1d5db',
    }));

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Origen del tráfico</h2>

            {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={90}
                            paddingAngle={3}
                            dataKey="value"
                        >
                            {pieData.map((entry, i) => (
                                <Cell key={i} fill={entry.fill} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            formatter={(value) => SOURCE_LABELS[value] ?? value}
                            wrapperStyle={{ fontSize: 12 }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            ) : (
                <p className="text-gray-400 text-sm py-8 text-center">Sin datos todavía</p>
            )}

            {sources.top_referrers.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
                        Top referrers
                    </p>
                    <ul className="space-y-2">
                        {sources.top_referrers.map((r, i) => (
                            <li key={i} className="flex justify-between text-sm">
                                <span className="text-gray-600 truncate max-w-[200px]">
                                    {r.referrer ? new URL(r.referrer).hostname : '—'}
                                </span>
                                <span className="font-medium text-gray-800 ml-2">{r.visits}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
