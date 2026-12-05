import { createContext, useContext } from "react";

export type RangeContextValue = {
    value: number | undefined;
    setValue: (value: number) => void;
    min: number;
    max: number;
    step: number;
    setBounds: (min: number, max: number, step: number) => void;
    progress: number;
    ticks: number[];
};

export const RangeContext = createContext<RangeContextValue | null>(null);

export function useRange(component: string): RangeContextValue {
    const context = useContext(RangeContext);

    if (!context) {
        throw new Error(`${component} must be used inside a RangeContainer.`);
    }

    return context;
}
