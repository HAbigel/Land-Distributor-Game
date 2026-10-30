import { CellState } from "./params.js";
import { getComponents, isTerritory, isWall, getNeighbours } from "./boardHelpers.js";

export function checkIllegalStates(board, houseHabitants){
    const rows = board.length;
    const cols = board[0]?.length;
    
    const illegalCells = Array.from(
        { length: rows },
        () => Array(cols).fill(0)
    );

    const wallBlockedCells = hasWallBlock(board);
    for (const coordinates of wallBlockedCells) {
        illegalCells[coordinates.row][coordinates.col] = 1;
    }

    const territoryBlocks = getComponents(board, isTerritory);
    const blocksWithHouses = housesOfBlocks(territoryBlocks, board, houseHabitants)
    for (const block of blocksWithHouses) {
        if(hasTooManyOrNoHouses(block)){
            for (const coordinates of block.cells) {
                illegalCells[coordinates.row][coordinates.col] = 1;
            }
            continue;
        }
        if(hasTooSmallTerritory(block, board) || hasTooBigTerritory(block)){
            for (const coordinates of block.cells) {
                illegalCells[coordinates.row][coordinates.col] = 1;
            }
            continue;
        }
    }

    return illegalCells;
}


function hasWallBlock(board) {
    const affectedCells = [];
    for (let r = 0; r < board.length - 1; r++) {
        for (let c = 0; c < board[0].length - 1; c++) {
            if (
                isWall(board[r][c]) &&
                isWall(board[r + 1][c]) &&
                isWall(board[r][c + 1]) &&
                isWall(board[r + 1][c + 1])
            ) {
                affectedCells.push({row: r, col: c}, {row: r+1, col: c}, {row: r, col: c+1}, {row: r+1, col: c+1});
            }
        }
    }
    
    return affectedCells;
}

function hasTooSmallTerritory(block, board){
    const nonExpandable = block.cells.every(cell =>
        getNeighbours(board, cell.row, cell.col).every(([r, c]) =>
            board[r][c] !== CellState.EMPTY
        )
    );
    const tooSmall = block.cells.length < block.houses[0].habitants;
    return tooSmall && nonExpandable;
}

function hasTooBigTerritory(block){
    return block.cells.length > block.houses[0].habitants;
}

function hasTooManyOrNoHouses(block){
    return block.houses.length !== 1;
}

function housesOfBlocks(territoryBlocks, board, houseHabitants){
    return territoryBlocks.map(block => housesOfBlock(block, board, houseHabitants));
}

function housesOfBlock(territoryBlock, board, houseHabitants){
    const houses = territoryBlock.filter(({ row, col }) => board[row][col] === CellState.HOUSE);
    return {
        cells: territoryBlock,
        houses: houses.map(({ row, col }) => ({
            row,
            col,
            habitants: houseHabitants[row][col]
        }))
    };
}
