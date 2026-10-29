import { loadLeaderboard } from "./leaderboard.js";
import { CellState } from "./game.js";

export function switchToSection(sectionId){
    document.querySelectorAll("#main-menu > section").forEach(section => {
        section.hidden = true;
    });
    document.querySelector("#game-screen").hidden = true;
    document.querySelector("#victory-screen").hidden = true;

    document.querySelector(sectionId).hidden = false;
}

export function renderLeaderBoard(){
    const leaderboardLevelElement = document.querySelector("#leaderboard-difficulty");
    const level = leaderboardLevelElement.value;
    const leaderboardList = document.querySelector("#leaderboard-list");
    const leaderboard = loadLeaderboard(level);
    leaderboardList.replaceChildren();
    for (const result of leaderboard) {
        const item = document.createElement("li");
        item.textContent =
            `${newResult.playerName} — ` +
            `${newResult.level} — ` +
            `${Math.floor(newResult.elapsedSeconds / 60)}:` +
            `${String(newResult.elapsedSeconds % 60).padStart(2, "0")}`;
            leaderboardList.append(item);
    }
}

/* export function renderBoard(cells, houseHabitants){
    return cells
        .map(row => row.map(renderCell).join(""))
        .join("");
} */

export function renderBoard(cells, houseHabitants) {
    return cells
        .map((row, rowIndex) => row.map((cell, colIndex) =>
            renderCell(cell, rowIndex, colIndex, houseHabitants)).join("")
        ).join("");
}

/* function renderCell(cell){
    const classes = ["cell"];
    if(cell === CellState.HOUSE) {
        classes.push("territory")
        classes.push("house")
        return `<div class="${classes.join(" ")}">${houseHabitants}</div>`;
    }
    if(cell === CellState.WALL){
        classes.push("wall");
    }
    if(cell === CellState.TERRITORY){
        classes.push("territory")
    }
    if(cell === CellState.EMPTY){
        classes.push("empty")
    }

    return `<div class="${classes.join(" ")}"></div>`;
}  */

function renderCell(cell, row, col, houseHabitants) {
    const classes = ["cell"];
    if (cell === CellState.HOUSE) {
        classes.push("territory", "house");
        const habitants = houseHabitants[row][col];
        return `<div class="${classes.join(" ")}">${habitants}</div>`;
        return `
            <div class="${classes.join(" ")}">
                <span class="house-emoji">🛖</span>
                <span class="house-habitants">${habitants}</span>
            </div>
        `;
    }
    if (cell === CellState.WALL) {
        classes.push("wall");
    }
    if (cell === CellState.TERRITORY) {
        classes.push("territory");
    }
    if (cell === CellState.EMPTY) {
        classes.push("empty");
    }
    return `<div class="${classes.join(" ")}"></div>`;
}