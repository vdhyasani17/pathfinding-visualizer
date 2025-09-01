import { MAX_COLS, MAX_ROWS } from "./constants";
import type { GridType, TileType } from "./types";

const createRow = (row: number, startTile: TileType, endTile: TileType) => {
    const currentRow = []
    for (let col = 0; col < MAX_COLS; col++) {
        currentRow.push({
            row,
            col,
            isStart: startTile.row === row && startTile.col === col,
            isEnd: endTile.row === row && endTile.col === col,
            isWall: false,
            distance: Infinity,
            isPath: false,
            isTraversed: false,
            parent: null
        });
    }
    return currentRow;
}

export const createGrid = (startTile: TileType, endTile: TileType) => {
    const grid: GridType = [];
    for (let row = 0; row < MAX_ROWS; row++) {
        grid.push(createRow(row, startTile, endTile))
    }
    return grid
}

export const checkIfStartOrEnd = (row: number, col: number) => {
    return (row === 1 && col === 1) || (row === MAX_ROWS - 2 && col === MAX_COLS - 2)
}

export const createNewGrid = (grid: GridType, row: number, col: number) => {
    const newGrid = grid.slice();
    const newTile = {
        ...newGrid[row][col],
        isWall: !newGrid[row][col].isWall
    }

    newGrid[row][col] = newTile
    return newGrid
}

export const isEqual = (a: TileType, b: TileType) => {
    return a.row === b.row && a.col === b.col
}

export const sleep = (ms: number) => {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

export const getRandomInt = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const outOfBounds = (row: number, col: number) => {
    if (row < 0 || row >= MAX_ROWS || col < 0 || col >= MAX_COLS) {
        return true
    }
}