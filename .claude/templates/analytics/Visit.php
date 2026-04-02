<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Visit extends Model
{
    protected $fillable = [
        'session_id',
        'url',
        'page_title',
        'referrer',
        'source',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'device',
        'browser',
        'os',
        'country_code',
        'country',
        'city',
        'duration',
        'is_bounce',
    ];

    protected $casts = [
        'is_bounce' => 'boolean',
        'duration'  => 'integer',
    ];

    // ── Scopes ────────────────────────────────────────────────────────────────

    public function scopeLastDays($query, int $days = 30)
    {
        return $query->where('created_at', '>=', now()->subDays($days));
    }

    public function scopeToday($query)
    {
        return $query->whereDate('created_at', today());
    }

    public function scopeThisWeek($query)
    {
        return $query->whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()]);
    }

    public function scopeThisMonth($query)
    {
        return $query->whereMonth('created_at', now()->month)
                     ->whereYear('created_at', now()->year);
    }

    public function scopePreviousMonth($query)
    {
        return $query->whereMonth('created_at', now()->subMonth()->month)
                     ->whereYear('created_at', now()->subMonth()->year);
    }
}
