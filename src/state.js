import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";

export let board = []
export let houseHabitants = [];
export let playerName = "";
export let level = null;
export let elapsedSeconds = 0;
export let isCompleted = false;

export function setup(gameState){
    board = gameState.cells;
    houseHabitants = gameState.houseHabitants;
    playerName = gameState.playerName;
    level = gameState.level;
    elapsedSeconds = gameState.elapsedSeconds;
    isCompleted = gameState.isCompleted;
}

export function toggleWall(row, col){
    const cell = board[row][col];
    if (cell === CellState.WALL) {
        DestroyWall(row, col);
    }
    else{
        BuildWall(row, col);
    }
}

function BuildWall(row, col){
    setCellState(row, col, CellState.WALL);
}

function DestroyWall(row, col){
    setCellState(row, col, CellState.EMPTY);
}

export function toggleTerritory(row, col){
    const cell = board[row][col];
    if (cell === CellState.TERRITORY) {
        UnmarkTerritory(row, col);
    }
    else{
        MarkTerritory(row, col);
    }
}

function MarkTerritory(row, col){
    setCellState(row, col, CellState.TERRITORY);
}

function UnmarkTerritory(row, col){
    setCellState(row, col, CellState.EMPTY);
}

function setCellState(row, col, newState) {
    const cell = board[row][col];

    if (cell === undefined) {
        return false;
    }

    if (cell === newState) {
        return false;
    }

    if (cell === CellState.HOUSE) {
        return false;
    }

    board[row][col] = newState;
    return true;
}