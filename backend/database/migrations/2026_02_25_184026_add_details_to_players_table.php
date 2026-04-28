<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('players', function (Blueprint $table) {
            if (!Schema::hasColumn('players', 'role_type')) {
                $table->string('role_type')->nullable();
            }
            if (!Schema::hasColumn('players', 'address')) {
                $table->text('address')->nullable();
            }
            if (!Schema::hasColumn('players', 'raw_password_view')) {
                $table->string('raw_password_view')->nullable();
            }
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('players', function (Blueprint $table) {
            $table->dropColumn(['role_type', 'address', 'raw_password_view']);
        });
    }
};
