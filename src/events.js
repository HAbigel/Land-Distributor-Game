import { renderLeaderBoard, switchToSection } from "./render.js"

export function onStartNewGame(){
    switchToSection("#game-screen")
}

export function onShowLoadGameOptions(){
    switchToSection("#saved-games-section")
}

export function onShowRankings(){
    switchToSection("#leaderboard-section");
    renderLeaderBoard();
}

export function onShowRules(){
    switchToSection("#rules-section")
}

export function onReturnToMenu(){
    switchToSection("#menu-home")
}