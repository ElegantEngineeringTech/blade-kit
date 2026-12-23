import type { ComponentProps } from "react";
import clsx from "clsx";

type SelectProps = Omit<ComponentProps<"select">, "size"> & {
    size?: string;
    color?: string;
    variant?: string;
};
export default function Select({
    size = "md",
    color = "white",
    variant = "solid",
    className,
    ...props
}: SelectProps) {
    return (
        <select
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
