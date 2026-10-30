import { onStartNewGame, onShowLoadGameOptions, onShowRankings, onShowRules, onReturnToMenu, onCellClicked, onDraggingCell, onDraggingStopped, onSaveGame } from "./events.js";

// MENU-HOME
const newGameForm = document.querySelector("#new-game-form");
const loadGameMenuButton = document.querySelector("#load-game-button");
const leaderboardMenuButton = document.querySelector("#leaderboard-button");
const rulesMenuButton = document.querySelector("#rules-button");
const returnToMenuButtons = document.querySelectorAll("#return-to-menu-button");

newGameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(newGameForm);
    const playerName = formData.get("playerName");
    const level = formData.get("difficulty");
    onStartNewGame(playerName, level);
});
loadGameMenuButton.addEventListener("click", onShowLoadGameOptions);
leaderboardMenuButton.addEventListener("click", onShowRankings);
rulesMenuButton.addEventListener("click", onShowRules);
for (const returnToMenuButton of returnToMenuButtons) {
    returnToMenuButton.addEventListener("click", onReturnToMenu);
}

// LEADERBOARD
const leaderboardLevelElement = document.querySelector("#leaderboard-difficulty");
leaderboardLevelElement.addEventListener("change", onShowRankings);

// GAME
const boardElement = document.querySelector("#board-section");
boardElement.addEventListener("mousedown", onCellClicked);
boardElement.addEventListener("contextmenu", event => {
    event.preventDefault();
});
boardElement.addEventListener("mouseover", onDraggingCell);
boardElement.addEventListener("mouseup", onDraggingStopped);
document.addEventListener("mouseup", onDraggingStopped);

const saveGameButtonElement = document.querySelector("#save-game-button");
saveGameButtonElement.addEventListener("click", onSaveGame);