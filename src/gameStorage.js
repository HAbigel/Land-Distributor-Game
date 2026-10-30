import { board, houseHabitants, playerName, level, elapsedSeconds } from "./state.js";

export function LoadSavedGames(){
    const savedData = localStorage.getItem(
        "savedGames"
    );

    if (savedData === null) {
        return [];
    }

    const savedGames = JSON.parse(savedData);
    return Array.isArray(savedGames) ? savedGames : [];
}

export function SaveGame(){
    const savedGames = LoadSavedGames();
    const currentGame = {
        board,
        houseHabitants,
        playerName,
        level,
        elapsedSeconds,
    }
    savedGames.push(currentGame);
    localStorage.setItem("savedGames", JSON.stringify(savedGames));
}