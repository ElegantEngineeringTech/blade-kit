import type { ComponentProps } from "react";
import clsx from "clsx";

type AlertProps = ComponentProps<"div"> & {
    color?: string;
    variant?: string;
    size?: string;
};

export default function Alert({
    color = "sky",
    variant = "light",
    size = "lg",
    className,
    ...props
}: AlertProps) {
    return (
        <div
            {...props}
            className={clsx(
                "el-alert el-color el-size el-text el-bg el-ring el-border el-shadow",
                className,
            )}
            data-color={color}
            data-variant={variant}
            data-size={size}
        />
    );
}
