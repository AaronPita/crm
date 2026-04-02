function formatDuration(seconds) {
    if (!seconds) return '—';
    if (seconds < 60) return `${seconds}s`;
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

export default function TopPages({ pages }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Páginas más visitadas — últimos 30 días</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left text-gray-400 border-b border-gray-100">
                            <th className="pb-3 font-medium pr-4">Página</th>
                            <th className="pb-3 font-medium text-right pr-4">Visitas</th>
                            <th className="pb-3 font-medium text-right pr-4">Únicos</th>
                            <th className="pb-3 font-medium text-right pr-4">Tiempo medio</th>
                            <th className="pb-3 font-medium text-right">Rebote</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {pages.map((page, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                                <td className="py-3 pr-4">
                                    <div className="font-medium text-gray-800 truncate max-w-xs">
                                        {page.page_title || page.url}
                                    </div>
                                    <div className="text-gray-400 text-xs truncate max-w-xs">{page.url}</div>
                                </td>
                                <td className="py-3 pr-4 text-right font-semibold text-gray-800">
                                    {page.visits.toLocaleString()}
                                </td>
                                <td className="py-3 pr-4 text-right text-gray-500">
                                    {page.unique_visitors.toLocaleString()}
                                </td>
                                <td className="py-3 pr-4 text-right text-gray-500">
                                    {formatDuration(page.avg_duration)}
                                </td>
                                <td className="py-3 text-right">
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                        page.bounce_rate > 70
                                            ? 'bg-red-50 text-red-600'
                                            : page.bounce_rate > 40
                                            ? 'bg-amber-50 text-amber-600'
                                            : 'bg-emerald-50 text-emerald-600'
                                    }`}>
                                        {page.bounce_rate}%
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {pages.length === 0 && (
                            <tr>
                                <td colSpan={5} className="py-8 text-center text-gray-400">
                                    Sin datos todavía
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
