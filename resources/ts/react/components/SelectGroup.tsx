import type { ComponentProps } from "react";
import clsx from "clsx";

type SelectGroupProps = ComponentProps<"div"> & {
    size?: string;
    color?: string;
    variant?: string;
};

export default function SelectGroup({
    size = "md",
    color = "white",
    variant = "solid",
    className,
    ...props
}: SelectGroupProps) {
    return (
        <div
            {...props}
            className={clsx(
                "el-select el-color el-size el-text el-bg el-ring el-border el-shadow",
                className,
            )}
            data-size={size}
            data-color={color}
            data-variant={variant}
        />
    );
}
