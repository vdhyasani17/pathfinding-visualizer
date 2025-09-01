import { MAX_COLS, MAX_ROWS, SPEEDS, WALL_TILE_STYLE } from "./constants";
import type { SpeedType, TileType } from "./types";

export const createWall = (
    startTile: TileType,
    endTile: TileType,
    speed: SpeedType
): Promise<void> => {
    return new Promise((resolve) => {
        console.log(SPEEDS, speed)
        const delay = 6 * SPEEDS.find((s) => s.value === speed)!.value - 1;

        for (let row = 0; row < MAX_ROWS; row++) {
            setTimeout(() => {
                for (let col = 0; col < MAX_COLS; col++) {
                    if (row % 2 === 0 || col % 2 === 0) {
                        const isStartTile = row === startTile.row && col === startTile.col;
                        const isEndTile = row === endTile.row && col === endTile.col;

                        if (!isStartTile && !isEndTile) {
                            setTimeout(() => {
                                document.getElementById(`${row}-${col}`)!.className =
                                    `${WALL_TILE_STYLE} animate-wall`;
                            }, 0); // you can bring back delay*col if you want staggered effect
                        }
                    }
                }

                // if this is the LAST row’s timeout, resolve the promise
                if (row === MAX_ROWS - 1) {
                    resolve();
                }
            }, delay * (MAX_ROWS / 2) * row);
        }
    });
};
