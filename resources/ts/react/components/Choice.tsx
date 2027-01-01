import clsx from "clsx";
import type { ComponentProps, ElementType } from "react";

type ChoiceProps<T extends ElementType = "div"> = {
    tag?: T;
    size?: string;
    color?: string;
} & Omit<ComponentProps<T>, "color">;

export default function Choice<T extends ElementType = "div">({
    tag,
    size = "md",
    color = "black",
    className,
    ...props
}: ChoiceProps<T>) {
    const Component = tag ?? "div";

    return (
        <Component
            {...props}
            className={clsx("el-choice el-color el-size", className)}
            data-size={size}
            data-color={color}
        />
    );
}
