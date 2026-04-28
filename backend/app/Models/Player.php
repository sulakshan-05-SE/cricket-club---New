<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Player extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'age',
        'batting_style',
        'bowling_style',
        'matches_played',
        'runs',
        'wickets',
        'image',
        'role_type',
        'address',
        'raw_password_view',
        'caption',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function scores()
    {
        return $this->hasMany(Score::class);
    }
}
