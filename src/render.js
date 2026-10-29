import { loadLeaderboard } from "./leaderboard.js";
import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";
import { elapsedSeconds } from "./state.js";
import { LoadSavedGames } from "./game.js";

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
    timerElement.innerHTML = renderTime(elapsedSeconds);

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
    const timeElement = document.querySelector("#game-timer");
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function renderCell(cell, row, col, houseHabitants) {
    const classes = ["cell"];
    const coordinates = `data-row="${row}" data-col="${col}"`;
    if (cell === CellState.HOUSE) {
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

// SAVED GAMES
export function renderSavedGames() {
    const savedGames = LoadSavedGames();
    const container = document.querySelector("#saved-games-list");

    container.innerHTML = "";

    savedGames.forEach((game, index) => {
        const card = document.createElement("div");
        card.id = "saved-game";

        const title = document.createElement("h3");
        title.textContent = game.playerName;

        const levelInfo = document.createElement("p");
        levelInfo.textContent = `Difficulty: ${LEVEL_NAMES[game.level]}`;

        const timeInfo = document.createElement("p");
        timeInfo.textContent = `Time: ${renderTime(game.elapsedSeconds)}`;

        const miniBoard = document.createElement("div");
        miniBoard.classList.add("mini-board");

        miniBoard.style.gridTemplateColumns = `repeat(${game.board[0].length}, 1fr)`;

        miniBoard.innerHTML = renderBoard(
            game.board,
            game.houseHabitants
        );

        card.append(title, levelInfo, timeInfo, miniBoard);
        card.dataset.index = index;

        container.appendChild(card);
    });
}