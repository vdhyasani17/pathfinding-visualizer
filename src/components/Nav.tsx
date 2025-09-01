import { useState } from "react";
import { usePathfinding } from "../hooks/usePathfinding";
import { useTile } from "../hooks/useTile";
import { ALGORITHMS, END_TILE_CONFIGURATION, MAZES, START_TILE_CONFIGURATION } from "../utils/constants";
import { resetGrid } from "../utils/resetGrid";
import type { AlgorithmType, MazeType } from "../utils/types";
import { Select } from "./Select";
import { runMazeAlgorithm } from "../utils/runMazeAlgorithm";
import { useSpeed } from "../hooks/useSpeed";
import { runPathfindingAlgorithm } from "../utils/runPathfindingAlgorithm";

export function Nav() {
    const [isDisabled, setIsDisabled] = useState(false)
    const { maze, setMaze, grid, setGrid, algorithm, setAlgorithm, setIsMazeBuilding } = usePathfinding();
    const { startTile, endTile } = useTile();
    const { speed } = useSpeed();

    const handleGenerateMaze = (maze: MazeType) => {
        if (maze === "NONE") {
            setMaze(maze)
            resetGrid({ grid, startTile, endTile })
            return;
        }
        resetGrid({ grid, startTile, endTile })
        setMaze(maze);
        setIsDisabled(true);
        runMazeAlgorithm({ maze, grid, startTile, endTile, setIsDisabled, speed, setIsMazeBuilding, setGrid })
    }

    const handleRunningPathfinder = (algorithm: AlgorithmType) => {
        // handle calling runPathfinder logic
        setAlgorithm(algorithm);
        setIsDisabled(true)
        runPathfindingAlgorithm({ algorithm, grid, startTile, endTile, setIsDisabled, speed, setIsMazeBuilding, setGrid })
    }

    return (
        <div className="flex items-center justify-center min-h-[4.5rem] border-b shadow-gray-200 sm:px-5 px-0 mb-10">
            <div className="flex items-center lg:justify-between justify-center w-full sm:w-[52rem]">
                <h1 className="lg:flex hidden font-arimo w-[40%] text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-red-400">Pathfinding Visualizer</h1>
                <Select
                    label="Maze"
                    value={maze}
                    options={MAZES}
                    onChange={(e) => {
                        handleGenerateMaze(e.target.value as MazeType)
                    }}
                />
                <Select
                    label="Algorithm"
                    value={algorithm}
                    options={ALGORITHMS}
                    onChange={(e) => {
                        handleRunningPathfinder(e.target.value as AlgorithmType)
                    }}
                />
            </div>
        </div>
    )
}