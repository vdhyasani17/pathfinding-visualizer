import { isEqual, outOfBounds, sleep } from "../../../utils/helpers";
import type { GridType, SpeedType, TileType } from "../../../utils/types";

export const dfs = async (
    grid: GridType,
    startTile: TileType,
    endTile: TileType,
    speed: SpeedType,
    setIsDisabled: (isDisabled: boolean) => void,
    setGrid: (grid: GridType) => void
) => {
    let pathExists = false
    const path: TileType[] = []
    const delay = speed

    const rec = async (r: number, c: number) => {
        if (outOfBounds(r, c) || grid[r][c].isWall || grid[r][c].isTraversed) {
            return;
        }
        else if (isEqual(grid[r][c], endTile)) {
            pathExists = true
            path.unshift(grid[r][c])
            return;
        }
        await sleep(delay)
        grid[r][c].isTraversed = true
        setGrid([...grid])
        if (!pathExists) {
            await rec(r - 1, c)
        }
        if (!pathExists) {
            await rec(r + 1, c)
        }
        if (!pathExists) {
            await rec(r, c + 1)
        }
        if (!pathExists) {
            await rec(r, c - 1)
        }

        if (pathExists) {
            path.unshift(grid[r][c])
        }
    }

    await rec(startTile.row, startTile.col)
    console.log("after rec", path)

    for (const tile of path) {
        tile.isPath = true
        setGrid([...grid])
        await new Promise((resolve) => setTimeout(resolve, delay))
    }

    return path
}