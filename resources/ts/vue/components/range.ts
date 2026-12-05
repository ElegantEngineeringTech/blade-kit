import { type ComputedRef, inject, type InjectionKey, type Ref } from "vue";

export type RangeContext = {
    value: Ref<number | undefined>;
    min: Ref<number>;
    max: Ref<number>;
    step: Ref<number>;
    progress: ComputedRef<number>;
    ticks: ComputedRef<number[]>;
};

export const rangeKey: InjectionKey<RangeContext> = Symbol("range");

export function useRange(component: string): RangeContext {
    const context = inject(rangeKey, null);

    if (!context) {
        throw new Error(`${component} must be used inside a RangeContainer.`);
    }

    return context;
}
