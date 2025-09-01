import { twMerge } from "tailwind-merge";
import { usePathfinding } from "../hooks/usePathfinding";
import { MAX_COLS, MAX_ROWS } from "../utils/constants";
import { Tile } from "./Tile";
import { useState, type RefObject } from "react";
import { checkIfStartOrEnd, createGrid, createNewGrid } from "../utils/helpers";


export function Grid({ isVisualizationRunningRef }: { isVisualizationRunningRef: RefObject<boolean> }) {
    const { grid, setGrid } = usePathfinding();
    const [isMouseDown, setIsMouseDown] = useState(false);

    const outOfBounds = (row: number, col: number) => {
        if (row < 0 || row >= MAX_ROWS || col < 0 || col >= MAX_COLS) {
            return true
        }
    }

    const handleMouseDown = (row: number, col: number) => {
        if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col) || outOfBounds(row, col)) {
            return
        }

        setIsMouseDown(true)
        const newGrid = createNewGrid(grid, row, col)
        setGrid(newGrid)
    }

    const handleMouseUp = (row: number, col: number) => {
        if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) {
            return
        }

        setIsMouseDown(false);
    }

    const handleMouseEnter = (row: number, col: number) => {
        if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) {
            return
        }

        if (isMouseDown) {
            const newGrid = createNewGrid(grid, row, col)
            setGrid(newGrid)
        }
    }

    return (
        <div
            className={twMerge(
                // Base classes
                "flex items-center flex-col justify-center border-sky-300",
                // Control grid height
                `lg:min-h-[${MAX_ROWS * 17}px] md:min-h-[${MAX_ROWS * 15}px] sm:min-h-[${MAX_ROWS * 8}px] min-h-[${MAX_ROWS * 7}px]`,
                // Control grid width
                `lg:min-w-[${MAX_COLS * 17}px] md:min-w-[${MAX_COLS * 15}px] sm:min-w-[${MAX_COLS * 8}px] min-w-[${MAX_COLS * 7}px]`
            )}
            onMouseLeave={() => setIsMouseDown(false)}
        >
            {grid.map((row, rowIndex) => (
                <div key={rowIndex} className="flex">
                    {row.map((tile, tileIndex) => {
                        return (
                            <Tile
                                key={tileIndex}
                                row={tile.row}
                                col={tile.col}
                                isStart={tile.isStart}
                                isEnd={tile.isEnd}
                                isTraversed={tile.isTraversed}
                                isWall={tile.isWall}
                                isPath={tile.isPath}
                                handleMouseDown={() => handleMouseDown(tile.row, tile.col)}
                                handleMouseUp={() => handleMouseUp(tile.row, tile.col)}
                                handleMouseEnter={() => handleMouseEnter(tile.row, tile.col)}
                            />
                        )
                    })}
                </div>
            ))}
        </div>
    )
}