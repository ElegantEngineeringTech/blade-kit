import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";
import FieldError, { type FieldErrorSlot } from "./FieldError";
import FieldHelp from "./FieldHelp";
import FieldLabel from "./FieldLabel";
import FieldTooltip from "./FieldTooltip";

export type FieldProps = Omit<ComponentProps<"div">, "children"> & {
    label?: ReactNode;
    help?: ReactNode;
    error?: string | string[] | null;
    /** Replaces the error message, like Vue's error slot: it renders even without an error. */
    renderError?: FieldErrorSlot;
    tooltip?: ReactNode;
    htmlFor?: string;
    children?: ReactNode;
};

export default function Field({
    label,
    help,
    error,
    renderError,
    tooltip,
    htmlFor,
    children,
    className,
    ...props
}: FieldProps) {
    return (
        <FieldTooltip tooltip={tooltip}>
            {({ trigger }) => (
                <div {...props} {...trigger} className={clsx("flex flex-col gap-1.5", className)}>
                    {label ? <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel> : null}

                    {children}

                    {help ? <FieldHelp>{help}</FieldHelp> : null}

                    <FieldError error={error}>{renderError}</FieldError>
                </div>
            )}
        </FieldTooltip>
    );
}
