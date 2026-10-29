import { CellState, LEVEL_NAMES, LEVEL_MAPS } from "./params.js";

export function createBaseGameState(playerName, level) {
    const { rows, cols, houses } = LEVEL_MAPS[level];

    const cells = Array.from(
        { length: rows },
        () => Array(cols).fill(CellState.EMPTY)
    );

    const houseHabitants = Array.from(
        { length: rows },
        () => Array(cols).fill(0)
    );

    for (const house of houses) {
        cells[house.row][house.col] = CellState.HOUSE;
        houseHabitants[house.row][house.col] = house.habitants;
    }

    return {
        cells,
        houseHabitants,
        playerName,
        level,
        elapsedSeconds: 0,
        isCompleted: false
    };
}