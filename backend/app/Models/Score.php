<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Score extends Model
{
    use HasFactory;

    protected $fillable = [
        'match_id',
        'player_id',
        'runs',
        'wickets',
    ];

    public function cricketMatch()
    {
        return $this->belongsTo(CricketMatch::class, 'match_id');
    }

    public function player()
    {
        return $this->belongsTo(Player::class);
    }
}
