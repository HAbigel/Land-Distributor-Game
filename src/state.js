import { CellState, LEVEL_NAMES, LEVEL_MAPS, DIRECTIONS } from "./params.js";
import { onTimerTick } from "./events.js";
import { checkIllegalStates } from "./warnings.js";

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

export function isGameWon() {
    if (board.some(row => row.some(cell => cell === CellState.EMPTY))) {
        return false;
    }

    const illegalCells = checkIllegalStates(board, houseHabitants);
    if (illegalCells.flat().some(legalState => legalState === 1)){
        return false;
    }

    const wallBlocks = getComponents(isWall);
    if (wallBlocks.length > 1) {
        return false;
    }

    return true;
}

export function getWinnersData(){
    return {playerName, level, elapsedSeconds}
}

export function toggleWall(row, col){
    const cell = board[row][col];
    if (isWall(cell)) {
        DestroyWall(row, col);
    }
    else{
        BuildWall(row, col);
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

export function isWall(cell){
    return (cell === CellState.WALL)
}

export function isTerritory(cell){
    return (cell === CellState.TERRITORY || cell === CellState.HOUSE)
}

export function incrementElapsedSeconds() {
    elapsedSeconds++;
}

export function getComponents(condition) {
    const rows = board.length;
    const cols = board[0]?.length;
    const visited = Array.from(
        { length: rows },
        () => Array(cols).fill(false)
    );
    const components = [];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (visited[r][c] || !condition(board[r][c])) {
                continue;
            }

            const component = [];
            const queue = [[r, c]];
            visited[r][c] = true;

            for (let i = 0; i < queue.length; i++) {
                const [row, col] = queue[i];
                component.push({row, col});

                for (const [neighbourRow, neighbourCol] of getNeighbors(row, col)) {
                    if (
                        !visited[neighbourRow][neighbourCol] &&
                        condition(board[neighbourRow][neighbourCol])
                    ) {
                        visited[neighbourRow][neighbourCol] = true;
                        queue.push([neighbourRow, neighbourCol]);
                    }
                }
            }

            components.push(component);
        }
    }

    return components;
}

function getNeighbors(row, col) {
    return DIRECTIONS
        .map(([dr, dc]) => [row + dr, col + dc])
        .filter(([r, c]) => inBounds(board, r, c));
}

function inBounds(board, row, col) {
    return (
        row >= 0 &&
        row < board.length &&
        col >= 0 &&
        col < board[0].length
    );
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

