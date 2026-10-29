import { renderBoard } from "./render.js";

export const CellState = Object.freeze({
    EMPTY: "empty",
    WALL: "wall",
    HOUSE: "house",
    TERRITORY: "territory"
});

export const LEVEL_NAMES = Object.freeze({
    easy: "Könnyű",
    medium: "Közepes",
    hard: "Nehéz",
});

export const LEVEL_MAPS = {
    easy: {
        rows: 5,
        cols: 5,
        houses: [
            { row: 0, col: 0, habitants: 1},
            { row: 0, col: 2, habitants: 5},
            { row: 2, col: 1, habitants: 1},
            { row: 3, col: 3, habitants: 5},
            { row: 4, col: 0, habitants: 1}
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
    const { rows, cols, houses } = LEVEL_MAPS[level];

    const cells = Array.from(
        { length: rows },
        () => Array(cols).fill(CellState.EMPTY)
    );

    const houseHabitants = Array.from(
        { length: rows },
        () => Array(cols).fill(0)
    );

    for (const house of houses) {
        cells[house.row][house.col] = CellState.HOUSE;
        houseHabitants[house.row][house.col] = house.habitants;
    }

    return {
        cells,
        houseHabitants,
        playerName,
        level,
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