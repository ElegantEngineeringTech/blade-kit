import clsx from "clsx";
import type { ComponentProps, ElementType } from "react";

type ChoiceItemProps<T extends ElementType = "div"> = {
    tag?: T;
    color?: string;
} & Omit<ComponentProps<T>, "color">;

export default function ChoiceItem<T extends ElementType = "div">({
    tag,
    color,
    className,
    ...props
}: ChoiceItemProps<T>) {
    const Component = tag ?? "div";

    return (
        <Component
            {...props}
            className={clsx("el-choice-item", color && "el-color", className)}
            data-color={color}
        />
    );
}
