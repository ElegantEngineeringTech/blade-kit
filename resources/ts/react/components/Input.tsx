import type { ComponentProps } from "react";
import clsx from "clsx";

type InputProps = Omit<ComponentProps<"input">, "size"> & {
    size?: string;
    color?: string;
    variant?: string;
};

export default function Input({
    size = "base",
    color = "white",
    variant = "solid",
    className,
    ...props
}: InputProps) {
    return (
        <input
            {...props}
            className={clsx("el-input el-text el-bg el-ring el-outline el-border", className)}
            data-color={color}
            data-variant={variant}
            data-size={size}
        />
    );
}
