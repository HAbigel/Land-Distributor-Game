import { renderLeaderboard, switchToSection, renderGame, renderBoard, renderTime, renderSavedGames, renderVictory } from "./render.js"
import { createBaseGameState, SaveGame, LoadSavedGames } from "./game.js";
import { setup, toggleTerritory, toggleWall, board, houseHabitants, incrementElapsedSeconds, elapsedSeconds, isGameWon, getWinnersData, playerName, level } from "./state.js";
import { saveLeaderboardResult } from "./leaderboard.js";
import { CellState } from "./params.js";
// import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";

let visitedCells = new Set();
let isDragging = false; 
let toggleToState = null;
let timer = null;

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

export function onStartNewGame(playerName, level){
    switchToSection("#game-screen");
    const gameState = createBaseGameState(playerName, level);
    setup(gameState);
    renderGame(gameState);
    startTimer();
}

export function onShowLoadGameOptions(){
    switchToSection("#saved-games-section");
    renderSavedGames();
    const savedGamesContainer = document.querySelector("#saved-games-list");
    savedGamesContainer.addEventListener("click", event => {
        const card = event.target.closest("#saved-game");
        if (!card) {
            return
        }
        if (!savedGamesContainer.contains(card)) {
            return
        }

        const savedGames = LoadSavedGames();
        const index = Number(card.dataset.index);
        const game = savedGames[index];
        console.log(game)
        if (game) {
            onLoadGame(game);
        }
    });
}

export function onShowRankings(){
    switchToSection("#leaderboard-section");
    renderLeaderboard();
}

export function onShowRules(){
    switchToSection("#rules-section");
}

export function onReturnToMenu(){
    stopTimer();
    switchToSection("#menu-home");
}

export function onLoadGame(game){
    stopTimer();
    switchToSection("#game-screen");
    const gameState = {
        board : game.board,
        houseHabitants : game.houseHabitants,
        playerName : game.playerName,
        level : game.level,
        elapsedSeconds : game.elapsedSeconds,
    }
    setup(gameState);
    renderGame(gameState);
    startTimer();
}

// game
export function onCellClicked(event){
    if(!event.target.closest("div.cell")) { 
        return ;
    }
    const cellElement = event.target.closest("div.cell");
    if (cellElement.classList.contains("house")) {
        return;
    }
    const boardElement = event.target.closest("#board-section");
    const row = Number(cellElement.dataset.row);
    const col = Number(cellElement.dataset.col);

    if (event.button === 2){
        event.preventDefault();
        toggleTerritory(row, col);
    }

    if (event.button === 0){
        isDragging = true;
        const key = `${row}-${col}`;
        visitedCells.add(key);
        toggleToState = board[row][col] === CellState.WALL ? CellState.EMPTY : CellState.WALL;
        toggleWall(row, col, toggleToState);
    }
    
    boardElement.innerHTML = renderBoard(board, houseHabitants);
    const gameWon = isGameWon();
    if (gameWon){
        OnGameWon();
    }
}

export function onDraggingCell(event){
    if (!isDragging ) {
        return;
    }
    if(!event.target.closest("div.cell")) { 
        return ;
    }
    const cellElement = event.target.closest("div.cell");
    if (cellElement.classList.contains("house")) {
        return;
    }
    event.preventDefault();
    const boardElement = event.target.closest("#board-section");
    const row = Number(cellElement.dataset.row);
    const col = Number(cellElement.dataset.col);
    const key = `${row}-${col}`;
    if (visitedCells.has(key)) {
        return;
    }
    visitedCells.add(key);
    toggleWall(row, col, toggleToState);
    
    boardElement.innerHTML = renderBoard(board, houseHabitants);
    const gameWon = isGameWon();
    if (gameWon){
        OnGameWon();
    }
}

export function onDraggingStopped(){
    isDragging = false;
    visitedCells.clear(); 
    toggleToState = null; 
}

export function onTimerTick(){
    incrementElapsedSeconds();
    const timerElement = document.querySelector("#game-timer");
    timerElement.innerHTML = renderTime(elapsedSeconds);
}

export function onSaveGame(){
    SaveGame();
    onReturnToMenu();
}

function OnGameWon(){
    const {playerName, level, elapsedSeconds} = getWinnersData();
    stopTimer();
    saveLeaderboardResult(playerName, level, elapsedSeconds);
    switchToSection("#victory-screen");
    renderVictory(playerName, level, elapsedSeconds);
}