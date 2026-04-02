<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Visit;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AnalyticsController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Analytics/Index', [
            'kpis'    => $this->kpis(),
            'trend'   => $this->trend(30),
            'pages'   => $this->topPages(),
            'sources' => $this->sources(),
            'devices' => $this->devices(),
        ]);
    }

    public function updateVisit(Request $request, Visit $visit): void
    {
        $request->validate([
            'duration'   => 'nullable|integer|min:0|max:86400',
            'page_title' => 'nullable|string|max:255',
        ]);

        $visit->update(array_filter([
            'duration'   => $request->duration,
            'page_title' => $request->page_title,
        ], fn($v) => $v !== null));
    }

    // ── Data methods ──────────────────────────────────────────────────────────

    private function kpis(): array
    {
        $todayVisits   = Visit::today()->count();
        $todayUnique   = Visit::today()->distinct('session_id')->count('session_id');
        $weekVisits    = Visit::thisWeek()->count();
        $monthVisits   = Visit::thisMonth()->count();
        $prevMonth     = Visit::previousMonth()->count();
        $monthChange   = $prevMonth > 0
            ? round(($monthVisits - $prevMonth) / $prevMonth * 100)
            : 0;

        $last30        = Visit::lastDays(30);
        $avgDuration   = (clone $last30)->whereNotNull('duration')->avg('duration');
        $total         = (clone $last30)->count();
        $bounced       = (clone $last30)->where('is_bounce', true)->count();
        $bounceRate    = $total > 0 ? round($bounced / $total * 100) : 0;

        return [
            'today_visits'   => $todayVisits,
            'today_unique'   => $todayUnique,
            'week_visits'    => $weekVisits,
            'month_visits'   => $monthVisits,
            'month_change'   => $monthChange,
            'avg_duration'   => $avgDuration ? round($avgDuration) : null,
            'bounce_rate'    => $bounceRate,
        ];
    }

    private function trend(int $days): array
    {
        return Visit::selectRaw('DATE(created_at) as date, COUNT(*) as visits, COUNT(DISTINCT session_id) as unique_visitors')
            ->where('created_at', '>=', now()->subDays($days))
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->toArray();
    }

    private function topPages(): array
    {
        return Visit::selectRaw('
                url,
                MAX(page_title) as page_title,
                COUNT(*) as visits,
                COUNT(DISTINCT session_id) as unique_visitors,
                ROUND(AVG(duration)) as avg_duration,
                ROUND(AVG(is_bounce) * 100) as bounce_rate
            ')
            ->lastDays(30)
            ->groupBy('url')
            ->orderByDesc('visits')
            ->limit(10)
            ->get()
            ->toArray();
    }

    private function sources(): array
    {
        $bySource = Visit::selectRaw('source, COUNT(*) as visits')
            ->lastDays(30)
            ->groupBy('source')
            ->orderByDesc('visits')
            ->get()
            ->toArray();

        $topReferrers = Visit::selectRaw('referrer, COUNT(*) as visits')
            ->lastDays(30)
            ->where('source', 'referral')
            ->whereNotNull('referrer')
            ->groupBy('referrer')
            ->orderByDesc('visits')
            ->limit(5)
            ->get()
            ->toArray();

        return ['by_source' => $bySource, 'top_referrers' => $topReferrers];
    }

    private function devices(): array
    {
        $byDevice = Visit::selectRaw('device, COUNT(*) as visits')
            ->lastDays(30)
            ->groupBy('device')
            ->get()
            ->toArray();

        $byBrowser = Visit::selectRaw('browser, COUNT(*) as visits')
            ->lastDays(30)
            ->groupBy('browser')
            ->orderByDesc('visits')
            ->get()
            ->toArray();

        $byCountry = Visit::selectRaw('country, country_code, COUNT(*) as visits')
            ->lastDays(30)
            ->whereNotNull('country')
            ->groupBy('country', 'country_code')
            ->orderByDesc('visits')
            ->limit(8)
            ->get()
            ->toArray();

        return [
            'by_device'  => $byDevice,
            'by_browser' => $byBrowser,
            'by_country' => $byCountry,
        ];
    }
}
