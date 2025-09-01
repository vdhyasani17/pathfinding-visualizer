import { MAX_COLS, MAX_ROWS } from "../../../utils/constants";
import { createWall } from "../../../utils/createWall";
import { destroyWall } from "../../../utils/destroyWall";
import { getRandomInt, isEqual, sleep } from "../../../utils/helpers";
import type { GridType, SpeedType, TileType } from "../../../utils/types";

export const binaryTree = async (
    grid: GridType,
    startTile: TileType,
    endTile: TileType,
    setIsDisabled: (isDisabled: boolean) => void,
    speed: SpeedType
) => {
    await createWall(startTile, endTile, speed)

    for (const row of grid) {
        for (const tile of row) {
            if (tile.row % 2 === 0 || tile.col % 2 === 0) {
                if (isEqual(tile, startTile) || isEqual(tile, endTile)) {
                    continue
                }
                else {
                    tile.isWall = true
                }
            }
        }
    }

    for (let row = 1; row < MAX_ROWS; row += 2) {
        for (let col = 1; col < MAX_COLS; col += 2) {
            const isEndTile = (row === endTile.row && col === endTile.col)
            if (isEndTile) {
                continue
            } else if (row === endTile.row) {
                await destroyWall(grid, row, col, 1, speed)
            } else if (col === endTile.col) {
                await destroyWall(grid, row, col, 0, speed)
            } else {
                await destroyWall(grid, row, col, getRandomInt(0, 1), speed)
            }
            grid[row][col].isWall = false
        }
    }

    setIsDisabled(false)
}