import { binaryTree } from "../lib/algorithms/maze/binaryTree";
import { recursiveDivision } from "../lib/algorithms/maze/recursiveDivision";
import type { GridType, MazeType, SpeedType, TileType } from "./types"

export const runMazeAlgorithm = async ({
    maze,
    grid,
    startTile,
    endTile,
    setIsDisabled,
    speed,
    setIsMazeBuilding,
    setGrid
}: {
    maze: MazeType;
    grid: GridType;
    startTile: TileType;
    endTile: TileType;
    setIsDisabled: (isDisabled: boolean) => void;
    speed: SpeedType;
    setIsMazeBuilding: (isMazeBuilding: boolean) => void;
    setGrid: (grid: GridType) => void;
}) => {
    setIsMazeBuilding(true)
    if (maze === "BINARY") {
        await binaryTree(grid, startTile, endTile, setIsDisabled, speed)
    }
    else if (maze === "RECURSIVE_DIVISION") {
        await recursiveDivision(grid, startTile, endTile, setIsDisabled, setGrid, speed)
    }
    setIsMazeBuilding(false)
}