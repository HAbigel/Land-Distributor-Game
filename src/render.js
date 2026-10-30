import { loadLeaderboard } from "./leaderboardStorage.js";
import { CellState, LEVEL_NAMES } from "./params.js";
import { elapsedSeconds } from "./state.js";
import { LoadSavedGames } from "./gameStorage.js";
import { checkIllegalStates } from "./warnings.js";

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
            `${result.playerName} — ` +
            `${LEVEL_NAMES[result.level]} — ` +
            renderTime(result.elapsedSeconds);
            leaderboardList.append(item);
    }
}

// GAME
export function renderGame(gameState){
    const playerNameElement = document.querySelector("#current-player");
    const levelNameElement = document.querySelector("#current-level");
    const timerElement = document.querySelector("#game-timer");
    const boardElement = document.querySelector("#board-section");

    playerNameElement.textContent = gameState.playerName;
    levelNameElement.textContent = LEVEL_NAMES[gameState.level];
    timerElement.textContent = renderTime(elapsedSeconds);

    boardElement.style.setProperty(
        "--cols",
        gameState.board[0].length
    );
    
    boardElement.innerHTML = renderBoard(gameState.board, gameState.houseHabitants);
}

export function renderTime(elapsedSeconds){
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function renderBoard(board, houseHabitants) {
    const illegalCells = checkIllegalStates(board, houseHabitants);
    return board
        .map((row, rowIndex) => row.map((cell, colIndex) =>
            renderCell(cell, rowIndex, colIndex, houseHabitants, illegalCells)).join("")
        ).join("");
}

function renderCell(cell, row, col, houseHabitants, illegalCells) {
    const classes = ["cell"];
    const coordinates = `data-row="${row}" data-col="${col}"`;
    if (illegalCells[row][col] === 1) {
        classes.push("warning");
    }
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
    const savedGamesListElement = document.querySelector("#saved-games-list");

    savedGamesListElement.replaceChildren();

    savedGames.forEach((game, index) => {
        const miniGameCard = document.createElement("div");
        miniGameCard.id = "saved-game";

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

        miniGameCard.append(title, levelInfo, timeInfo, miniBoard);
        miniGameCard.dataset.index = index;

        savedGamesListElement.appendChild(miniGameCard);
    });
}

// VICTORY
export function renderVictory(playerName, level, elapsedSeconds){
    const winnerNameElement = document.querySelector("#victory-player");
    const winnerLevelElement = document.querySelector("#victory-level");
    const winnerTimeElement = document.querySelector("#victory-time");
    winnerNameElement.textContent = playerName;
    winnerLevelElement.textContent = LEVEL_NAMES[level];
    winnerTimeElement.textContent = renderTime(elapsedSeconds);
}