import { createContext, useState } from "react";
import { type SpeedType } from "../utils/types";
import { SPEED_VALUES } from "../utils/constants";

interface SpeedContextInterface {
    speed: SpeedType;
    setSpeed: (speed: SpeedType) => void;
}

export const SpeedContext = createContext<SpeedContextInterface | undefined>(
    undefined
);

export const SpeedProvider = ({ children }: { children: React.ReactNode }) => {
    const [speed, setSpeed] = useState<SpeedType>(SPEED_VALUES[1]);

    return (
        <SpeedContext.Provider value={{ speed, setSpeed }}>
            {children}
        </SpeedContext.Provider>
    );
};