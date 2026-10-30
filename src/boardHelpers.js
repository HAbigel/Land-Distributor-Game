import { DIRECTIONS, CellState } from "./params.js";

export function isWall(cell){
    return (cell === CellState.WALL)
}

export function isTerritory(cell){
    return (cell === CellState.TERRITORY || cell === CellState.HOUSE)
}

export function getComponents(board, condition) {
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

                for (const [neighbourRow, neighbourCol] of getNeighbours(board, row, col)) {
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

export function getNeighbours(board, row, col) {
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