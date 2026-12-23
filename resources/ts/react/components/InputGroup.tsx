import type { ComponentProps } from "react";
import clsx from "clsx";

type InputGroupProps = ComponentProps<"div"> & {
    size?: string;
    color?: string;
    variant?: string;
};

export default function InputGroup({
    size = "md",
    color = "white",
    variant = "solid",
    className,
    ...props
}: InputGroupProps) {
    return (
        <div
            {...props}
            className={clsx("el-input el-text el-bg el-border el-ring", className)}
            data-size={size}
            data-color={color}
            data-variant={variant}
        />
    );
}
