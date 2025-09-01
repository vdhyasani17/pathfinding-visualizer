import type { AlgorithmSelectType, MazeSelectType, SpeedSelectType, SpeedType } from "./types";

export const MAX_ROWS = 39;
export const MAX_COLS = 49;

export const START_TILE_CONFIGURATION = {
    row: 1,
    col: 1,
    isStart: true,
    isEnd: false,
    isWall: false,
    distance: 0,
    isPath: false,
    isTraversed: false,
    parent: null
}

export const END_TILE_CONFIGURATION = {
    row: MAX_ROWS - 2,
    col: MAX_COLS - 2,
    isStart: false,
    isEnd: true,
    isWall: false,
    distance: 0,
    isPath: true,
    isTraversed: false,
    parent: null
}

export const TILE_STYLE = "lg:h-[17px] md:h-[15px] sm:h-[8px] h-[7px] lg:w-[17px] md:w-[15px] sm:w-[8px] w-[7px] border border-blue-300" // border border-gray-400
export const BASE_TILE_STYLE = `${TILE_STYLE} bg-[#2D263A]`
export const PATH_TILE_STYLE = `${TILE_STYLE} bg-emerald-500`
export const TRAVERSED_TILE_STYLE = `${TILE_STYLE} bg-indigo-500`
export const WALL_TILE_STYLE = `${TILE_STYLE} bg-white`
export const START_TILE_STYLE = `${TILE_STYLE} bg-orange-500`
export const END_TILE_STYLE = `${TILE_STYLE} bg-red-500`

export const MAZES: MazeSelectType[] = [
    { value: "NONE", name: "No Maze" },
    { value: "BINARY", name: "Binary Tree" },
    { value: "RECURSIVE_DIVISION", name: "Recursive Division" }
]

export const ALGORITHMS: AlgorithmSelectType[] = [
    { value: "BFS", name: "BFS" },
    { value: "DFS", name: "DFS" },
    { value: "DIJKSTRA", name: "Dijkstra" },
    { value: "A_STAR", name: "A*" }
]

export const MIN_SPEED = 0.5 as const;
export const MAX_SPEED = 2 as const;
export const SPEED_VALUES = [MIN_SPEED, (MIN_SPEED + MAX_SPEED) / 2, MAX_SPEED] as const;

export const SPEEDS: SpeedSelectType[] = [
    { value: SPEED_VALUES[2], name: "Fast" },
    { value: SPEED_VALUES[1], name: "Normal" },
    { value: SPEED_VALUES[0], name: "Slow" }
]
