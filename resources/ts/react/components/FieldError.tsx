import type { ComponentProps } from "react";
import clsx from "clsx";
import { renderSlot, type Slot } from "./utils";

export type FieldErrorSlot = Slot<{ message: string | null }>;

type FieldErrorProps = Omit<ComponentProps<"p">, "children"> & {
    error?: string | string[] | null;
    children?: FieldErrorSlot;
};

export default function FieldError({ error, children, className, ...props }: FieldErrorProps) {
    const message = Array.isArray(error) ? (error[0] ?? null) : error || null;

    if (!message && children === undefined) return null;

    return (
        <p
            {...props}
            className={clsx("text-sm font-semibold text-rose-500 [&_a]:underline", className)}
        >
            {renderSlot(children, { message }, message)}
        </p>
    );
}
