const LEADERBOARD_KEYS = {
    easy: "leaderboard_easy",
    medium: "leaderboard_medium",
    hard: "leaderboard_hard"
};

export function loadLeaderboard(level){
    const savedData = localStorage.getItem(
        LEADERBOARD_KEYS[level]
    );

    if (savedData === null) {
        return [];
    }

    const leaderboard = JSON.parse(savedData);
    return Array.isArray(leaderboard) ? leaderboard : [];
}

export function saveLeaderboardResult(playerName, level, elapsedSeconds){
    const leaderboard = loadLeaderboard(level);
    const newResult = {
        playerName,
        level,
        elapsedSeconds,
        completedAt: new Date().toISOString()
    };
    leaderboard.push(newResult);
    leaderboard.sort((a, b) => a.elapsedSeconds - b.elapsedSeconds);
    localStorage.setItem(LEADERBOARD_KEYS[level], JSON.stringify(leaderboard));
}
