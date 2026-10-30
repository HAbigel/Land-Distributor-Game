import { CellState, LEVEL_MAPS } from "./params.js";
import { checkIllegalStates } from "./warnings.js";
import { getComponents, isWall, isTerritory } from "./boardHelpers.js"

export let board = []
export let houseHabitants = [];
export let playerName = "";
export let level = null;
export let elapsedSeconds = 0;


export function setup(gameState){
    board = gameState.board;
    houseHabitants = gameState.houseHabitants;
    playerName = gameState.playerName;
    level = gameState.level;
    elapsedSeconds = gameState.elapsedSeconds;
}

export function createBaseGameState(playerName, level) {
    const { rows, cols, houses } = LEVEL_MAPS[level];

    const board = Array.from(
        { length: rows },
        () => Array(cols).fill(CellState.EMPTY)
    );

    const houseHabitants = Array.from(
        { length: rows },
        () => Array(cols).fill(0)
    );

    for (const house of houses) {
        board[house.row][house.col] = CellState.HOUSE;
        houseHabitants[house.row][house.col] = house.habitants;
    }

    return {
        board,
        houseHabitants,
        playerName,
        level,
        elapsedSeconds: 0,
    };
}

export function isGameWon() {
    if (board.some(row => row.some(cell => cell === CellState.EMPTY))) {
        return false;
    }

    const illegalCells = checkIllegalStates(board, houseHabitants);
    if (illegalCells.flat().some(legalState => legalState === 1)){
        return false;
    }

    const wallBlocks = getComponents(board, isWall);
    if (wallBlocks.length > 1) {
        return false;
    }

    return true;
}

export function getWinnersData(){
    return {playerName, level, elapsedSeconds}
}

export function toggleWall(row, col, desiredCellState){
    if (isTerritory(board[row][col])){
        return;
    }
    if (isWall(desiredCellState)) {
        BuildWall(row, col);        
    }
    else{
        DestroyWall(row, col);
    }
}

export function toggleTerritory(row, col){
    const cell = board[row][col];
    if (isTerritory(cell)) {
        UnmarkTerritory(row, col);
    }
    else{
        MarkTerritory(row, col);
    }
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

