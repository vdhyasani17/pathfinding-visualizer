import { SPEEDS } from "../../../utils/constants"
import { isEqual, outOfBounds, sleep } from "../../../utils/helpers"
import type { GridType, SpeedType, TileType } from "../../../utils/types"

export const bfs = async (
    grid: GridType,
    startTile: TileType,
    endTile: TileType,
    speed: SpeedType,
    setIsDisabled: (isDisabled: boolean) => void,
    setGrid: (grid: GridType) => void
) => {
    const frontier: TileType[] = [startTile]
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]

    const delay = SPEEDS.find((s) => s.value === speed)!.value;
    let currentTile = null;

    while (frontier) {
        setGrid([...grid]); // rerender grid after next level tiles traversed
        currentTile = frontier.shift()


        if (isEqual(currentTile!, endTile)) {
            break;
        }

        for (const dir of directions) {
            const newRow = currentTile!.row + dir[0]
            const newCol = currentTile!.col + dir[1]
            if (!outOfBounds(newRow, newCol) && !grid[newRow][newCol].isWall && !grid[newRow][newCol].isTraversed) {
                grid[newRow][newCol].isTraversed = true;  // mark as traversed immediately (faster!) as opposed to marking when popped from frontier (slower!)
                grid[newRow][newCol].parent = currentTile!
                frontier.push(grid[newRow][newCol])
            }
        }

        await sleep(delay)
    }

    // animatePath
    const path = []
    while (currentTile) {
        path.unshift(currentTile!);
        currentTile = currentTile.parent!;
    }

    const animatePath = async (path: TileType[]) => {
        for (const node of path) {
            node.isPath = true
            document.getElementById(`${node.row}-${node.col}`)!.className += " animate-wall"
            await sleep(delay * 100);
            setGrid([...grid]);
        }
    }

    animatePath(path)

    setIsDisabled(false)

    return path
}