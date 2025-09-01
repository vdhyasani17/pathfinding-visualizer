import { BASE_TILE_STYLE } from "./constants";
import type { GridType, TileType } from "./types"

export const resetPathfinder = ({
    grid,
    startTile,
    endTile
}: {
    grid: GridType;
    startTile: TileType;
    endTile: TileType;
}) => {
    for (const row of grid) {
        for (const tile of row) {
            tile.isTraversed = false;
            tile.isPath = false;
            tile.distance = Infinity;
            tile.parent = null;

            // if (!tile.isStart && !tile.isEnd) {
            //     const tileElement = document.getElementById(`${tile.row}-${tile.col}`)
            //     if (tileElement) {
            //         tileElement.className = BASE_TILE_STYLE;
            //     }
            // }
        }
    }
}