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

