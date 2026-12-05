import { useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import Button from "./Button";
import Tooltip from "./Tooltip";

type ButtonCopyProps = Omit<ComponentProps<typeof Button>, "icon" | "iconRight"> & {
    copy?: string | (() => string);
    icon?: (copied: boolean) => ReactNode;
    iconRight?: (copied: boolean) => ReactNode;
    tooltip?: (copied: boolean) => ReactNode;
};
export default function ButtonCopy({
    copy,
    icon,
    iconRight,
    tooltip,
    children,
    onClick,
    ...props
}: ButtonCopyProps) {
    const [copied, setCopied] = useState(false);

    const onCopy = (event: MouseEvent<HTMLButtonElement | HTMLLabelElement>) => {
        onClick?.(event);
        const value = typeof copy === "function" ? copy() : copy;
        if (value) {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
            navigator.clipboard.writeText(value); // requires https
        }
    };

    return (
        <Tooltip tooltip={tooltip?.(copied)}>
            {({ trigger }) => (
                <Button
                    {...props}
                    {...trigger}
                    onClick={onCopy}
                    icon={icon?.(copied)}
                    iconRight={iconRight?.(copied)}
                >
                    {children}
                </Button>
            )}
        </Tooltip>
    );
}
