<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CricketMatch extends Model
{
    use HasFactory;

    protected $table = 'matches';

    protected $fillable = [
        'team_one',
        'team_two',
        'match_date',
        'location',
        'status',
        'result',
        'image',
    ];

    public function scores()
    {
        return $this->hasMany(Score::class, 'match_id');
    }
}
