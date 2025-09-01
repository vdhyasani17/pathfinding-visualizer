import { RiLoopLeftFill, RiPlayCircleFill } from "react-icons/ri"
import { usePathfinding } from "../hooks/usePathfinding"
import { resetGrid } from "../utils/resetGrid";
import { useTile } from "../hooks/useTile";
import { useState } from "react";
import { runMazeAlgorithm } from "../utils/runMazeAlgorithm";
import { useSpeed } from "../hooks/useSpeed";
import { runPathfindingAlgorithm } from "../utils/runPathfindingAlgorithm";
import { resetPathfinder } from "../utils/resetPathfinder";

export function PlayButton() {
    const [isDisabled, setIsDisabled] = useState(false)
    const { algorithm, grid, setGrid, isMazeBuilding, setIsMazeBuilding } = usePathfinding();
    const { startTile, endTile } = useTile();
    const { speed } = useSpeed();

    const handleRunPathfinder = async () => {
        resetPathfinder({ grid, startTile, endTile })
        await runPathfindingAlgorithm({ algorithm, grid, startTile, endTile, setIsDisabled, speed, setIsMazeBuilding, setGrid })
    }

    return (
        <button
            disabled={isMazeBuilding}
            className="bg-green-500 hover:bg-green-600 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center space-x-2 disabled:bg-gray-400"
            onClick={() => handleRunPathfinder()}
        >
            <RiPlayCircleFill className="h-6 w-8" />
        </button>
    )
}