import { BASE_TILE_STYLE, END_TILE_CONFIGURATION, MAX_COLS, MAX_ROWS, START_TILE_CONFIGURATION } from "./constants";
import type { GridType, TileType } from "./types";

export const resetGrid = ({
    grid,
    startTile = START_TILE_CONFIGURATION,
    endTile = END_TILE_CONFIGURATION,
}: {
    grid: GridType;
    startTile?: TileType;
    endTile?: TileType;
}) => {
    for (let row = 0; row < MAX_ROWS; row++) {
        for (let col = 0; col < MAX_COLS; col++) {
            const tile = grid[row][col]
            tile.isStart = startTile.row === row && startTile.col === col,
                tile.isEnd = endTile.row === row && endTile.col === col,
                tile.isWall = false,
                tile.distance = Infinity,
                tile.isPath = false,
                tile.isTraversed = false,
                tile.parent = null

            if (!tile.isStart && !tile.isEnd) {
                const tileElement = document.getElementById(`${tile.row}-${tile.col}`)

                if (tileElement) {
                    tileElement.className = BASE_TILE_STYLE
                }
            }
        }
    }
}