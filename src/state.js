import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";
import { onTimerTick } from "./events.js";

export let board = []
export let houseHabitants = [];
export let playerName = "";
export let level = null;
export let elapsedSeconds = 0;
export let isCompleted = false;
let timer = null;


export function setup(gameState){
    console.log(gameState);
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

export function toggleTerritory(row, col){
    const cell = board[row][col];
    if (cell === CellState.TERRITORY) {
        UnmarkTerritory(row, col);
    }
    else{
        MarkTerritory(row, col);
    }
}

export function startTimer(){
    if (timer !== null){
        return;
    }
    timer = setInterval(onTimerTick, 1000);
}

export function stopTimer(){
    clearInterval(timer);
    timer = null;
}

export function incrementElapsedSeconds() {
    elapsedSeconds++;
}

function BuildWall(row, col){
    setCellState(row, col, CellState.WALL);
}

function DestroyWall(row, col){
    setCellState(row, col, CellState.EMPTY);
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