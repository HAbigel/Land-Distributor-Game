import { loadLeaderboard } from "./leaderboard.js";

export function switchToSection(sectionId){
    document.querySelectorAll("#main-menu > section").forEach(section => {
        section.hidden = true;
    });
    document.querySelector("#game-screen").hidden = true;
    document.querySelector("#victory-screen").hidden = true;

    document.querySelector(sectionId).hidden = false;
}

export function renderLeaderBoard(){
    const leaderboardLevelElement = document.querySelector("#leaderboard-difficulty");
    const level = leaderboardLevelElement.value;
    const leaderboardList = document.querySelector("#leaderboard-list");
    const leaderboard = loadLeaderboard(level);
    leaderboardList.replaceChildren();
    for (const result of leaderboard) {
        const item = document.createElement("li");
        item.textContent =
            `${newResult.playerName} — ` +
            `${newResult.level} — ` +
            `${Math.floor(newResult.elapsedSeconds / 60)}:` +
            `${String(newResult.elapsedSeconds % 60).padStart(2, "0")}`;
            leaderboardList.append(item);
    }
}