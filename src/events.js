import { renderLeaderboard, switchToSection, renderGame, renderBoard, renderTime, renderSavedGames } from "./render.js"
import { createBaseGameState, SaveGame } from "./game.js";
import { setup, toggleTerritory, toggleWall, board, houseHabitants, incrementElapsedSeconds, startTimer, stopTimer, elapsedSeconds } from "./state.js";
// import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";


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

export function onLoadGame(gameState){
    switchToSection("#game-screen");
    setup(gameState);
    renderGame(gameState);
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
    const BoardSize = Math.sqrt(Array.from(boardElement.children).length);
    const cellIndex = Array.from(boardElement.children).indexOf(cellElement);
    const cols = board[0].length;
    const row = Math.floor(cellIndex / cols);
    const col = cellIndex % cols;

    if (event.button === 2){
        event.preventDefault();
        toggleTerritory(row, col);
    }

    if (event.button === 0){
        toggleWall(row, col);
    }
    
    boardElement.innerHTML = renderBoard(board, houseHabitants);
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