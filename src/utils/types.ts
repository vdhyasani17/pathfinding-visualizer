import { SPEED_VALUES } from "./constants";

export type AlgorithmType = "DIJKSTRA" | "BFS" | "DFS" | "A_STAR";
export interface AlgorithmSelectType { value: AlgorithmType; name: string; }

export type MazeType = "NONE" | "BINARY" | "RECURSIVE_DIVISION";
export interface MazeSelectType { value: MazeType; name: string; }

export type TileType = {
    row: number;
    col: number;
    isStart: boolean;
    isEnd: boolean;
    isWall: boolean;
    distance: number;
    isPath: boolean;
    isTraversed: boolean;
    parent: TileType | null;
}

export type GridType = TileType[][];

export type SpeedType = typeof SPEED_VALUES[0] | typeof SPEED_VALUES[1] | typeof SPEED_VALUES[2];
export interface SpeedSelectType { value: SpeedType; name: string }