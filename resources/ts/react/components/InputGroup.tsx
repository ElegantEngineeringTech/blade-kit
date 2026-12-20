import type { ChangeEventHandler, ComponentProps, ReactNode } from "react";
import clsx from "clsx";
import InputIcon from "./InputIcon";

type InputGroupProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> & {
    size?: string;
    color?: string;
    variant?: string;
    start?: ReactNode;
    icon?: ReactNode;
    iconRight?: ReactNode;
    end?: ReactNode;
    // Bound to the built-in input. An input passed as children carries its own.
    value?: string | number;
    defaultValue?: string | number;
    onChange?: ChangeEventHandler<HTMLInputElement>;
};

export default function InputGroup({
    size = "base",
    color = "white",
    variant = "solid",
    start,
    icon,
    iconRight,
    end,
    value,
    defaultValue,
    onChange,
    children,
    className,
    ...props
}: InputGroupProps) {
    return (
        <div
            {...props}
            className={clsx("el-input el-text el-bg el-outline el-border el-ring", className)}
            data-size={size}
            data-color={color}
            data-variant={variant}
        >
            {start}
            <div className="relative flex min-w-0 grow">
                {icon && <InputIcon>{icon}</InputIcon>}
                {children ?? (
                    <input
                        type="text"
                        value={value}
                        defaultValue={defaultValue}
                        onChange={onChange}
                    />
                )}
                {iconRight && <InputIcon>{iconRight}</InputIcon>}
            </div>
            {end}
        </div>
    );
}
