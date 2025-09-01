import { bfs } from "../lib/algorithms/pathfinding/bfs";
import { dfs } from "../lib/algorithms/pathfinding/dfs";
import type { GridType, MazeType, SpeedType, TileType, AlgorithmType } from "./types"

export const runPathfindingAlgorithm = async ({
    algorithm,
    grid,
    startTile,
    endTile,
    setIsDisabled,
    speed,
    setIsMazeBuilding,
    setGrid
}: {
    algorithm: AlgorithmType;
    grid: GridType;
    startTile: TileType;
    endTile: TileType;
    setIsDisabled: (isDisabled: boolean) => void;
    speed: SpeedType;
    setIsMazeBuilding: (isMazeBuilding: boolean) => void;
    setGrid: (grid: GridType) => void;
}) => {
    if (algorithm === "BFS") {
        return bfs(grid, startTile, endTile, speed, setIsDisabled, setGrid);
    }
    else if (algorithm === "DFS") {
        return dfs(grid, startTile, endTile, speed, setIsDisabled, setGrid);
    }
}