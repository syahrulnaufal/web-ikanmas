<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('list_pengurus', function (Blueprint $table) {
            $table->id();
            $table->integer('tahun');
            $table->string('divisi');
            $table->string('nama');
            $table->string('foto')->nullable();
            $table->string('perkenalan');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('list_penguruses');
    }
};
