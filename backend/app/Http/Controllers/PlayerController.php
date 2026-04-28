<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Player;
use App\Models\CricketMatch;
use App\Models\Score;

class PlayerController extends Controller
{
    public function getProfile(Request $request)
    {
        return response()->json($request->user()->load('player'));
    }

    public function updateProfile(Request $request)
    {
        $user = $request->user();
        $player = $user->player;

        $request->validate([
            'name' => 'required',
            'age' => 'nullable|integer',
            'batting_style' => 'nullable',
            'bowling_style' => 'nullable',
            'image' => 'nullable|image|max:2048',
        ]);

        $user->update(['name' => $request->name]);

        $playerData = $request->only(['age', 'batting_style', 'bowling_style']);

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('players', 'public');
            $playerData['image'] = $imagePath;
        }

        $player->update($playerData);

        return response()->json(['message' => 'Profile updated successfully', 'user' => $user->load('player')]);
    }

    public function getStats(Request $request)
    {
        $player = $request->user()->player;
        $scores = Score::where('player_id', $player->id)->with('cricketMatch')->get();

        $last3Matches = Score::where('player_id', $player->id)
            ->with('cricketMatch')
            ->orderBy('id', 'desc')
            ->take(3)
            ->get();

        return response()->json([
            'total_runs' => $scores->sum('runs'),
            'total_wickets' => $scores->sum('wickets'),
            'matches' => $scores,
            'last_3_matches' => $last3Matches
        ]);
    }

    public function getAssignments(Request $request)
    {
        // For simplicity, assignments are matches where player has a score entry or just upcoming matches
        $upcomingMatches = CricketMatch::where('match_date', '>=', now())
            ->where('status', 'scheduled')
            ->orderBy('match_date', 'asc')
            ->get();

        return response()->json($upcomingMatches);
    }
}
