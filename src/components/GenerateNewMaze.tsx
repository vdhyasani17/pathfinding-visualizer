import { RiLoopLeftFill } from "react-icons/ri"
import { usePathfinding } from "../hooks/usePathfinding"
import { resetGrid } from "../utils/resetGrid";
import { useTile } from "../hooks/useTile";
import { useState } from "react";
import { runMazeAlgorithm } from "../utils/runMazeAlgorithm";
import { useSpeed } from "../hooks/useSpeed";

export function GenerateNewMaze() {
    const [isDisabled, setIsDisabled] = useState(false)
    const { maze, grid, setGrid, isMazeBuilding, setIsMazeBuilding } = usePathfinding();
    const { startTile, endTile } = useTile();
    const { speed } = useSpeed();

    const handleRegenerateMaze = async () => {
        if (maze === "NONE") {
            return;
        }
        resetGrid({ grid, startTile, endTile })
        await runMazeAlgorithm({ maze, grid, startTile, endTile, setIsDisabled, speed, setIsMazeBuilding, setGrid })
    }

    return (
        <button
            disabled={isMazeBuilding}
            className="bg-blue-400 hover:bg-blue-500 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center space-x-2 disabled:bg-gray-400"
            onClick={() => handleRegenerateMaze()}
        >
            <RiLoopLeftFill className="h-6 w-8" />
        </button>
    )
}