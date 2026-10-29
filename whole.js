// events.js
import { renderLeaderBoard, switchToSection } from "./render.js"
import { startGame, createBaseGameState } from "./game.js";


export function onStartNewGame(playerName, level){
    switchToSection("#game-screen");
    const gameState = createBaseGameState(playerName, level);
    startGame(gameState);
}

export function onShowLoadGameOptions(){
    switchToSection("#saved-games-section");
}

export function onShowRankings(){
    switchToSection("#leaderboard-section");
    renderLeaderBoard();
}

export function onShowRules(){
    switchToSection("#rules-section");
}

export function onReturnToMenu(){
    switchToSection("#menu-home");
}

export function onLoadGame(gameState){
    switchToSection("#game-screen");
    startGame(gameState);
}

// game.js
const CellState = Object.freeze({
    EMPTY: "empty",
    WALL: "wall",
    HOUSE: "house",
    TERRITORY: "territory"
});

const LEVEL_MAPS = {
    easy: {
        rows: 5,
        cols: 5,
        houses: [
            { row: 0, col: 0, habitants: 1},
            { row: 0, col: 3, habitants: 5},
            { row: 2, col: 1, habitants: 1},
            { row: 3, col: 3, habitants: 5},
            { row: 0, col: 4, habitants: 1}
        ]
    },

    medium: {
        rows: 7,
        cols: 7,
        houses: [
            { row: 0, col: 0, habitants: 12},
            { row: 0, col: 6, habitants: 4},
            { row: 0, col: 3, habitants: 1},
            { row: 2, col: 3, habitants: 1},
            { row: 0, col: 5, habitants: 7},
            { row: 0, col: 4, habitants: 3}
        ]
    },

    hard: {
        rows: 10,
        cols: 10,
        houses: [
            { row: 0, col: 0, habitants: 12},
            { row: 0, col: 7, habitants: 7},

            { row: 2, col: 4, habitants: 2},

            { row: 4, col: 0, habitants: 5},
            { row: 4, col: 4, habitants: 1},
            { row: 4, col: 6, habitants: 2},
            { row: 4, col: 9, habitants: 1},

            { row: 6, col: 4, habitants: 1},
            { row: 6, col: 6, habitants: 1},
            { row: 6, col: 8, habitants: 1},

            { row: 7, col: 0, habitants: 13},
            { row: 7, col: 5, habitants: 1},

            { row: 8, col: 7, habitants: 4},
        ]
    }
};

export function createBaseGameState(playerName, level) {
    const cells = Array.from(
        { length: level.rows },
        () => Array(level.cols).fill(CellState.EMPTY)
    );

    // A házak rögzített mezők.
    for (const house of level.houses) {
        cells[house.row][house.col] = CellState.HOUSE;
    }

    return {
        cells,
        playerName,
        elapsedSeconds: 0,
        isCompleted: false
    };
}

export function setCellState(gameState, row, col, newState) {
    const cell = gameState.cells[row]?.[col];

    if (cell === undefined) {
        return false;
    }

    if (cell === CellState.HOUSE) {
        return false;
    }

    gameState.cells[row][col] = newState;
    return true;
}

export function startGame(gameState){
    playerNameElement = document.querySelector("#current-player");
    levelNameElement = document.querySelector("#current-level");
    timerElement = document.querySelector("#game-timer");
    boardElement = document.querySelector("#board-section");

    playerNameElement.innerHTML = gameState.playerName;
    levelNameElement.innerHTML = gameState.level;
    timerElement.innerHTML = gameState.elapsedSeconds;

    boardElement.innerHTML = renderBoard(board);

}

// render.js

export function renderBoard(cells){
    return `${cells.map(renderCell).join("")}`;
}

function renderCell(cell){
    const classes = ["cell"];
    if(cell === CellState.HOUSE) {
        classes.push("house")
    }
    if(cell === CellState.WALL){
        classes.push("wall");
    }
    if(cell === CellState.TERRITORY){
        classes.push("territory")
    }
    if(cell === CellState.EMPTY){
        classes.push("empty")
    }
    return `<div class="${classes.join(" ")}"></div>`;
}

