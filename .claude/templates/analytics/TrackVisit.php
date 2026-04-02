<?php

namespace App\Http\Middleware;

use App\Models\Visit;
use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Stevebauman\Location\Facades\Location;
use Symfony\Component\HttpFoundation\Response;

class TrackVisit
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if ($this->shouldSkip($request)) {
            return $response;
        }

        $sessionId = $request->cookie('visit_session') ?? hash('sha256', uniqid('vs_', true));

        $visit = Visit::create([
            'session_id'   => $sessionId,
            'url'          => '/' . ltrim($request->path(), '/'),
            'referrer'     => $request->header('Referer'),
            'source'       => $this->detectSource($request),
            'utm_source'   => $request->query('utm_source'),
            'utm_medium'   => $request->query('utm_medium'),
            'utm_campaign' => $request->query('utm_campaign'),
            'device'       => $this->detectDevice($request->userAgent() ?? ''),
            'browser'      => $this->detectBrowser($request->userAgent() ?? ''),
            'os'           => $this->detectOs($request->userAgent() ?? ''),
            ...$this->geolocate($request),
            'is_bounce'    => true,
        ]);

        // Previous pages in this session are no longer bounces
        Visit::where('session_id', $sessionId)
            ->where('id', '<', $visit->id)
            ->where('is_bounce', true)
            ->update(['is_bounce' => false]);

        Inertia::share('visitId', $visit->id);

        return $response->withCookie(
            cookie('visit_session', $sessionId, 60 * 24 * 365, '/', null, false, true, false, 'Lax')
        );
    }

    // ── Private helpers ───────────────────────────────────────────────────────

    private function shouldSkip(Request $request): bool
    {
        if (! $request->isMethod('GET')) {
            return true;
        }

        if ($request->is('admin*', 'api*', '_debugbar*', 'telescope*', 'horizon*')) {
            return true;
        }

        $ua = strtolower($request->userAgent() ?? '');
        $bots = ['bot', 'crawler', 'spider', 'slurp', 'preview', 'facebookexternalhit', 'curl/', 'wget/'];
        foreach ($bots as $bot) {
            if (str_contains($ua, $bot)) {
                return true;
            }
        }

        return false;
    }

    private function detectSource(Request $request): string
    {
        if ($request->query('utm_medium') === 'email') {
            return 'email';
        }

        if ($request->query('utm_source')) {
            return 'referral';
        }

        $referrer = $request->header('Referer', '');

        if (empty($referrer)) {
            return 'direct';
        }

        $host = parse_url(config('app.url'), PHP_URL_HOST) ?? '';
        if ($host && str_contains($referrer, $host)) {
            return 'direct';
        }

        $social = ['facebook', 'twitter', 'x.com', 'instagram', 'linkedin', 'tiktok', 'youtube', 'pinterest', 'reddit', 'whatsapp', 't.me'];
        foreach ($social as $domain) {
            if (str_contains($referrer, $domain)) {
                return 'social';
            }
        }

        $search = ['google', 'bing', 'yahoo', 'duckduckgo', 'baidu', 'yandex', 'ecosia'];
        foreach ($search as $engine) {
            if (str_contains($referrer, $engine)) {
                return 'organic';
            }
        }

        return 'referral';
    }

    private function detectDevice(string $ua): string
    {
        $ua = strtolower($ua);
        if (str_contains($ua, 'tablet') || str_contains($ua, 'ipad')) {
            return 'tablet';
        }
        if (str_contains($ua, 'mobile') || str_contains($ua, 'android') || str_contains($ua, 'iphone')) {
            return 'mobile';
        }
        return 'desktop';
    }

    private function detectBrowser(string $ua): string
    {
        if (str_contains($ua, 'Edg/'))                            return 'Edge';
        if (str_contains($ua, 'OPR/') || str_contains($ua, 'Opera')) return 'Opera';
        if (str_contains($ua, 'Chrome'))                          return 'Chrome';
        if (str_contains($ua, 'Firefox'))                         return 'Firefox';
        if (str_contains($ua, 'Safari'))                          return 'Safari';
        return 'Other';
    }

    private function detectOs(string $ua): string
    {
        if (str_contains($ua, 'Windows'))                        return 'Windows';
        if (str_contains($ua, 'iPhone') || str_contains($ua, 'iPad')) return 'iOS';
        if (str_contains($ua, 'Android'))                        return 'Android';
        if (str_contains($ua, 'Mac OS'))                         return 'macOS';
        if (str_contains($ua, 'Linux'))                          return 'Linux';
        return 'Other';
    }

    private function geolocate(Request $request): array
    {
        try {
            $location = Location::get($request->ip());
            if ($location) {
                return [
                    'country_code' => $location->countryCode ?: null,
                    'country'      => $location->countryName ?: null,
                    'city'         => $location->cityName ?: null,
                ];
            }
        } catch (\Throwable) {
            // Geolocation is best-effort — never fail a request because of it
        }
        return ['country_code' => null, 'country' => null, 'city' => null];
    }
}
