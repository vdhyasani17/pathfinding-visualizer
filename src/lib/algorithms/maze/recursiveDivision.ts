import { MAX_COLS, MAX_ROWS } from "../../../utils/constants"
import { getRandomInt, sleep } from "../../../utils/helpers"
import type { GridType, SpeedType, TileType } from "../../../utils/types"

export const recursiveDivision = async (
    grid: GridType,
    startTile: TileType,
    endTile: TileType,
    setIsDisabled: (isDisabled: boolean) => void,
    setGrid: (grid: GridType) => void,
    speed: SpeedType
) => {
    // create borders
    const delay = speed
    for (let col = 0; col < MAX_COLS; col++) {
        for (let row = 0; row < MAX_ROWS; row += MAX_ROWS - 1) {
            await sleep(delay)
            grid[row][col].isWall = true
            setGrid([...grid])
        }
    }

    for (let row = 1; row < MAX_ROWS - 1; row++) {
        for (let col = 0; col < MAX_COLS; col += (MAX_COLS - 1)) {
            await sleep(delay)
            grid[row][col].isWall = true
            setGrid([...grid])
        }
    }

    // create walls randomly

    const rec = async (minRow: number, maxRow: number, minCol: number, maxCol: number) => {
        if (maxRow < minRow || maxCol < minCol) {
            return;
        }
        let orient = false;
        if (maxRow - minRow > maxCol - minCol) {
            orient = true
        }
        if (orient && maxRow - minRow < 2) {
            return
        }
        else if (!orient && maxCol - minCol < 2) {
            return
        }
        let wall;
        let gap;
        if (orient) {
            wall = getRandomInt(minRow, maxRow)
            gap = getRandomInt(minCol, maxCol)
            while (wall % 2 !== 0) {
                wall = getRandomInt(minRow, maxRow)
            }
            while (gap % 2 !== 1) {
                gap = getRandomInt(minCol, maxCol)
            }
            for (let col = minCol; col <= maxCol; col++) {
                if (col === gap) {
                    continue
                }
                grid[wall][col].isWall = true
                setGrid([...grid])
                await sleep(delay * 10)
            }
            await rec(minRow, wall - 1, minCol, maxCol)
            await rec(wall + 1, maxRow, minCol, maxCol)
        } else {
            wall = getRandomInt(minCol, maxCol)
            gap = getRandomInt(minRow, maxRow)
            while (wall % 2 !== 0) {
                wall = getRandomInt(minCol, maxCol)
            }
            while (gap % 2 !== 1) {
                gap = getRandomInt(minRow, maxRow)
            }
            for (let row = minRow; row <= maxRow; row++) {
                if (row === gap) {
                    continue
                }
                grid[row][wall].isWall = true
                setGrid([...grid])
                await sleep(delay * 10)
            }
            await rec(minRow, maxRow, minCol, wall - 1)
            await rec(minRow, maxRow, wall + 1, maxCol)
        }

    }
    await rec(1, MAX_ROWS - 1, 1, MAX_COLS - 1)
}