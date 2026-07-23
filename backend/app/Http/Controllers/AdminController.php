<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Player;
use App\Models\CricketMatch;
use App\Models\Score;
use App\Models\News;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    // Dashboard Stats
    public function getStats()
    {
        $totalPlayers = User::where('role', 'player')->count();
        $totalMatches = CricketMatch::count();
        $totalNews = News::count();
        $pendingApprovals = User::where('role', 'player')->where('status', 'pending')->count();

        return response()->json([
            'total_players' => $totalPlayers,
            'total_matches' => $totalMatches,
            'total_news' => $totalNews,
            'pending_approvals' => $pendingApprovals,
        ]);
    }

    // Player Management
    public function getAllPlayers()
    {
        return response()->json(User::where('role', 'player')->with('player')->get());
    }

    public function createPlayer(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
            'age' => 'nullable|integer',
            'batting_style' => 'nullable',
            'bowling_style' => 'nullable',
            'image' => 'nullable|image|max:10240',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('players', 'public');
        }

        return DB::transaction(function () use ($request, $imagePath) {
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'player',
                'status' => 'active',
            ]);

            Player::create([
                'user_id' => $user->id,
                'age' => $request->age,
                'batting_style' => $request->batting_style,
                'bowling_style' => $request->bowling_style,
                'role_type' => $request->role_type,
                'address' => $request->address,
                'caption' => $request->caption,
                'raw_password_view' => $request->password,
                'image' => $imagePath,
            ]);

            return response()->json(['message' => 'Player created successfully', 'user' => $user->load('player')], 201);
        });
    }

    public function approvePlayer($id)
    {
        $user = User::findOrFail($id);
        $user->status = 'active';
        $user->save();
        return response()->json(['message' => 'Player approved successfully']);
    }

    public function deletePlayer($id)
    {
        User::findOrFail($id)->delete();
        return response()->json(['message' => 'Player deleted successfully']);
    }

    public function updatePlayer(Request $request, $id)
    {
        $user = User::findOrFail($id);
        $player = $user->player;

        $request->validate([
            'name' => 'required',
            'age' => 'nullable|integer',
            'batting_style' => 'nullable',
            'bowling_style' => 'nullable',
            'image' => 'nullable|image|max:10240',
        ]);

        $user->update(['name' => $request->name]);
        if ($request->password) {
            $user->update(['password' => Hash::make($request->password)]);
        }

        $playerData = $request->only(['age', 'batting_style', 'bowling_style', 'role_type', 'address', 'caption']);
        if ($request->password) {
            $playerData['raw_password_view'] = $request->password;
        }

        if ($request->hasFile('image')) {
            $playerData['image'] = $request->file('image')->store('players', 'public');
        }
        $player->update($playerData);

        return response()->json(['message' => 'Player updated successfully']);
    }

    // Match Management
    public function createMatch(Request $request)
    {
        $request->validate([
            'team_one' => 'required',
            'team_two' => 'required',
            'match_date' => 'required|date',
            'location' => 'required',
            'image' => 'nullable|image|max:10240',
        ]);

        $imageUrl = null;
        if ($request->hasFile('image')) {
            $imageUrl = $request->file('image')->store('matches', 'public');
        }

        $matchData = $request->all();
        $matchData['image'] = $imageUrl;

        $match = CricketMatch::create($matchData);
        return response()->json(['message' => 'Match created successfully', 'match' => $match], 201);
    }

    public function updateMatch(Request $request, $id)
    {
        $match = CricketMatch::findOrFail($id);

        $request->validate([
            'team_one' => 'required',
            'team_two' => 'required',
            'match_date' => 'required|date',
            'location' => 'required',
            'status' => 'required',
            'result' => 'nullable',
            'image' => 'nullable|image|max:10240',
        ]);

        $matchData = $request->only(['team_one', 'team_two', 'match_date', 'location', 'status', 'result']);

        if ($request->hasFile('image')) {
            $matchData['image'] = $request->file('image')->store('matches', 'public');
        }

        $match->update($matchData);
        return response()->json(['message' => 'Match updated successfully']);
    }

    public function updateScore(Request $request, $matchId)
    {
        $request->validate([
            'player_id' => 'required|exists:players,id',
            'runs' => 'required|integer',
            'wickets' => 'required|integer',
        ]);

        $score = Score::updateOrCreate(
            ['match_id' => $matchId, 'player_id' => $request->player_id],
            ['runs' => $request->runs, 'wickets' => $request->wickets]
        );

        // Update player career totals
        $player = Player::findOrFail($request->player_id);
        $player->runs = Score::where('player_id', $player->id)->sum('runs');
        $player->wickets = Score::where('player_id', $player->id)->sum('wickets');
        $player->matches_played = Score::where('player_id', $player->id)->count();
        $player->save();

        return response()->json(['message' => 'Score updated successfully', 'score' => $score]);
    }

    // News Management
    public function getAllNews()
    {
        return response()->json(News::latest()->get());
    }

    public function createNews(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'description' => 'required',
            'image' => 'nullable|image|max:10240',
        ]);

        $newsData = $request->only(['title', 'description']);
        if ($request->hasFile('image')) {
            $newsData['image'] = $request->file('image')->store('news', 'public');
        }

        $news = News::create($newsData);
        return response()->json(['message' => 'News posted successfully', 'news' => $news], 201);
    }

    public function updateNews(Request $request, $id)
    {
        $news = News::findOrFail($id);
        $request->validate([
            'title' => 'required',
            'description' => 'required',
            'image' => 'nullable|image|max:10240',
        ]);

        $newsData = $request->only(['title', 'description']);
        if ($request->hasFile('image')) {
            $newsData['image'] = $request->file('image')->store('news', 'public');
        }

        $news->update($newsData);
        return response()->json(['message' => 'News updated successfully']);
    }

    public function deleteNews($id)
    {
        News::findOrFail($id)->delete();
        return response()->json(['message' => 'News deleted successfully']);
    }
}
