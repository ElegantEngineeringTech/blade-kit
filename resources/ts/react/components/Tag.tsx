import clsx from "clsx";
import type { ComponentProps, ElementType } from "react";

type TagProps<T extends ElementType = "span"> = {
    tag?: T;
    size?: string;
    color?: string;
    variant?: string;
} & Omit<ComponentProps<T>, "color">;

export default function Tag<T extends ElementType = "span">({
    tag,
    size = "2xs",
    color,
    variant = "solid",
    className,
    ...props
}: TagProps<T>) {
    const Component = tag ?? "span";

    return (
        <Component
            {...props}
            className={clsx(
                "el-tag el-color el-size el-text el-bg el-ring el-border el-shadow",
                className,
            )}
            data-size={size}
            data-color={color}
            data-variant={variant}
        />
    );
}
