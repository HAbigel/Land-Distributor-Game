export const CellState = Object.freeze({
    EMPTY: "empty",
    WALL: "wall",
    HOUSE: "house",
    TERRITORY: "territory"
});

export const LEVEL_NAMES = Object.freeze({
    easy: "Könnyű",
    medium: "Közepes",
    hard: "Nehéz",
});

export const DIRECTIONS = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
];

export const LEVEL_MAPS = {
    easy: {
        rows: 5,
        cols: 5,
        houses: [
            { row: 0, col: 0, habitants: 1},
            { row: 0, col: 2, habitants: 5},
            { row: 2, col: 1, habitants: 1},
            { row: 3, col: 3, habitants: 5},
            { row: 4, col: 0, habitants: 1}
        ]
    },

    medium: {
        rows: 7,
        cols: 7,
        houses: [
            { row: 0, col: 0, habitants: 12},
            { row: 0, col: 6, habitants: 4},
            { row: 3, col: 0, habitants: 1},
            { row: 3, col: 2, habitants: 1},
            { row: 5, col: 0, habitants: 7},
            { row: 5, col: 5, habitants: 3}
        ]
    },

    hard: {
        rows: 10,
        cols: 10,
        houses: [
            { row: 0, col: 0, habitants: 12},
            { row: 0, col: 7, habitants: 7},

            { row: 2, col: 4, habitants: 2},

            { row: 4, col: 0, habitants: 5},
            { row: 4, col: 4, habitants: 1},
            { row: 4, col: 6, habitants: 2},
            { row: 4, col: 9, habitants: 1},

            { row: 6, col: 4, habitants: 1},
            { row: 6, col: 6, habitants: 1},
            { row: 6, col: 8, habitants: 1},

            { row: 7, col: 0, habitants: 13},
            { row: 7, col: 5, habitants: 1},

            { row: 8, col: 7, habitants: 4},
        ]
    }
};