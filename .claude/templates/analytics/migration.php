<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('visits', function (Blueprint $table) {
            $table->id();
            $table->string('session_id', 64);
            $table->string('url', 500);
            $table->string('page_title', 255)->nullable();
            $table->string('referrer', 500)->nullable();
            $table->string('source', 20)->default('direct'); // direct|organic|social|referral|email
            $table->string('utm_source', 100)->nullable();
            $table->string('utm_medium', 100)->nullable();
            $table->string('utm_campaign', 100)->nullable();
            $table->string('device', 10)->default('desktop'); // mobile|tablet|desktop
            $table->string('browser', 50)->nullable();
            $table->string('os', 50)->nullable();
            $table->char('country_code', 2)->nullable();
            $table->string('country', 100)->nullable();
            $table->string('city', 100)->nullable();
            $table->unsignedSmallInteger('duration')->nullable(); // seconds
            $table->boolean('is_bounce')->default(true);
            $table->timestamps();

            $table->index('session_id');
            $table->index('created_at');
            $table->index(['url', 'created_at']);
            $table->index(['source', 'created_at']);
            $table->index(['device', 'created_at']);
            $table->index(['country_code', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('visits');
    }
};
