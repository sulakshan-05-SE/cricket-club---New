<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\News;
use App\Models\CricketMatch;
use App\Models\User;

class PublicController extends Controller
{
    public function getNews()
    {
        return response()->json(News::orderBy('created_at', 'desc')->get());
    }

    public function getMatches()
    {
        return response()->json(CricketMatch::orderBy('match_date', 'desc')->get());
    }

    public function getPlayers()
    {
        $players = User::where('role', 'player')
            ->where('status', 'active')
            ->with([
                'player.scores' => function ($q) {
                    $q->latest()->take(3)->with('cricketMatch');
                }
            ])
            ->get();

        return response()->json($players);
    }

    public function getHomeData()
    {
        return response()->json([
            'latest_news' => News::orderBy('created_at', 'desc')->take(3)->get(),
            'upcoming_matches' => CricketMatch::where('match_date', '>=', now())
                ->where('status', 'scheduled')
                ->orderBy('match_date', 'asc')
                ->take(3)
                ->get(),
        ]);
    }
}
