import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";
import { board, houseHabitants, playerName, level, elapsedSeconds } from "./state.js";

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