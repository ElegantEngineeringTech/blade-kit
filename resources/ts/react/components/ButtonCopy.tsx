import { useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import Button from "./Button";
import Tooltip from "./Tooltip";
import { renderSlot, type Slot } from "./utils";

type ButtonCopyProps = Omit<ComponentProps<typeof Button>, "children"> & {
    copy?: string | (() => string);
    tooltip?: (copied: boolean) => ReactNode;
    children?: Slot<{ copied: boolean }>;
};
export default function ButtonCopy({
    copy,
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
                <Button {...props} {...trigger} data-copied={copied || undefined} onClick={onCopy}>
                    {renderSlot(children, { copied })}
                </Button>
            )}
        </Tooltip>
    );
}
