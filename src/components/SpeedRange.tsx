import { useSpeed } from "../hooks/useSpeed";
import { SPEED_VALUES, SPEEDS } from "../utils/constants";
import type { SpeedType } from "../utils/types";
import { usePathfinding } from "../hooks/usePathfinding";

export function SpeedRange() {
    const { speed, setSpeed } = useSpeed()
    const { isMazeBuilding } = usePathfinding();

    const MIN_SPEED = SPEED_VALUES[0]
    const MAX_SPEED = SPEED_VALUES[2]
    const step = (MAX_SPEED - MIN_SPEED) / (SPEED_VALUES.length - 1)
    const invertedSpeed = SPEED_VALUES[2] + SPEED_VALUES[0] - speed

    const handleSpeedChange = (speedValue: SpeedType) => {
        // const speed = { value: speedValue, name: SPEEDS.find((s) => s.value === speedValue)!.name }
        const invertedSpeed = SPEED_VALUES[2] + SPEED_VALUES[0] - speedValue
        setSpeed(invertedSpeed)
    }

    return (
        <div className="w-1/4">
            <label
                htmlFor="steps-range"
                className={`block mb-1 text-md font-medium ${isMazeBuilding ? "text-gray-500" : "text-gray-900 dark:text-white"}`}>
                {`Speed: ${SPEEDS.find((s) => s.value === invertedSpeed)!.name}`}
            </label>
            <input
                id="steps-range"
                type="range"
                min={SPEED_VALUES[0]}
                max={SPEED_VALUES[2]}
                step={step}
                value={invertedSpeed}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-500 disabled:accent-gray-400"
                onChange={(e) => handleSpeedChange(Number(e.target.value))}
                disabled={isMazeBuilding}
            />
        </div>
    )
}