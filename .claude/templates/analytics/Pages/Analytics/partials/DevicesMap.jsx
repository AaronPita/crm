import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const DEVICE_ICONS = { mobile: '📱', tablet: '📲', desktop: '🖥️' };
const DEVICE_LABELS = { mobile: 'Móvil', tablet: 'Tablet', desktop: 'Escritorio' };
const BROWSER_COLORS = ['#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff'];

const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 text-sm">
            <p className="font-medium text-gray-700">{payload[0].payload.browser}</p>
            <p className="text-gray-500">{payload[0].value.toLocaleString()} visitas</p>
        </div>
    );
};

export default function DevicesMap({ devices }) {
    const total = devices.by_device.reduce((sum, d) => sum + d.visits, 0);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Dispositivos y localización</h2>

            {/* Devices */}
            <div className="space-y-2 mb-6">
                {devices.by_device.map((d) => {
                    const pct = total > 0 ? Math.round((d.visits / total) * 100) : 0;
                    return (
                        <div key={d.device}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-gray-600">
                                    {DEVICE_ICONS[d.device]} {DEVICE_LABELS[d.device] ?? d.device}
                                </span>
                                <span className="font-medium text-gray-800">{pct}%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-indigo-500 rounded-full transition-all"
                                    style={{ width: `${pct}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Browsers */}
            {devices.by_browser.length > 0 && (
                <div className="mb-6">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">Navegadores</p>
                    <ResponsiveContainer width="100%" height={120}>
                        <BarChart data={devices.by_browser} layout="vertical" margin={{ left: 0 }}>
                            <XAxis type="number" hide />
                            <YAxis
                                type="category"
                                dataKey="browser"
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                axisLine={false}
                                tickLine={false}
                                width={60}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f5f5ff' }} />
                            <Bar dataKey="visits" radius={4}>
                                {devices.by_browser.map((_, i) => (
                                    <Cell key={i} fill={BROWSER_COLORS[i % BROWSER_COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Countries */}
            {devices.by_country.length > 0 && (
                <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">Top países</p>
                    <ul className="space-y-1.5">
                        {devices.by_country.map((c, i) => (
                            <li key={i} className="flex justify-between text-sm">
                                <span className="text-gray-600">
                                    {c.country_code && (
                                        <img
                                            src={`https://flagcdn.com/16x12/${c.country_code.toLowerCase()}.png`}
                                            alt={c.country_code}
                                            className="inline mr-2 mb-0.5"
                                            width={16}
                                            height={12}
                                        />
                                    )}
                                    {c.country}
                                </span>
                                <span className="font-medium text-gray-800">{c.visits.toLocaleString()}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
