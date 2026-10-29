import { loadLeaderboard } from "./leaderboard.js";
import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";

// SECTIONS
export function switchToSection(sectionId){
    document.querySelectorAll("#main-menu > section").forEach(section => {
        section.hidden = true;
    });
    document.querySelector("#game-screen").hidden = true;
    document.querySelector("#victory-screen").hidden = true;

    document.querySelector(sectionId).hidden = false;
}

// LEADERBOARD
export function renderLeaderboard(){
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

// GAME
export function renderGame(gameState){
    const playerNameElement = document.querySelector("#current-player");
    const levelNameElement = document.querySelector("#current-level");
    const timerElement = document.querySelector("#game-timer");
    const boardElement = document.querySelector("#board-section");

    playerNameElement.innerHTML = gameState.playerName;
    levelNameElement.innerHTML = LEVEL_NAMES[gameState.level];
    timerElement.innerHTML = gameState.elapsedSeconds;

    //boardElement.style.gridTemplateColumns =`repeat(${gameState.cells[0].length}, 50px)`;
    boardElement.style.setProperty(
        "--cols",
        gameState.cells[0].length
    );
    boardElement.innerHTML = renderBoard(gameState.cells, gameState.houseHabitants);
}

export function renderBoard(cells, houseHabitants) {
    return cells
        .map((row, rowIndex) => row.map((cell, colIndex) =>
            renderCell(cell, rowIndex, colIndex, houseHabitants)).join("")
        ).join("");
}

export function renderTime(elapsedSeconds){

}

function renderCell(cell, row, col, houseHabitants) {
    const classes = ["cell"];
    const coordinates = `data-row="${row}" data-col="${col}"`;
    if (cell === CellState.HOUSE) {
        console.log({ row, col, houseHabitants });
        console.log("Current row:", houseHabitants?.[row]);
        classes.push("territory", "house");
        const habitants = houseHabitants[row][col];
        return `<div class="${classes.join(" ")}" ${coordinates}>${habitants}</div>`;
    }
    if (cell === CellState.WALL) {
        classes.push("wall");
    }
    if (cell === CellState.TERRITORY) {
        classes.push("territory");
    }
    if (cell === CellState.EMPTY) {
        classes.push("empty");
    }
    return `<div class="${classes.join(" ")}" ${coordinates}></div>`;
}