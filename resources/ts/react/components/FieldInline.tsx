import clsx from "clsx";
import FieldError from "./FieldError";
import FieldHelp from "./FieldHelp";
import FieldLabel from "./FieldLabel";
import FieldTooltip from "./FieldTooltip";
import type { FieldProps } from "./Field";

export default function FieldInline({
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
                <div
                    {...props}
                    {...trigger}
                    className={clsx("flex items-start gap-1.5", className)}
                >
                    <div className="mr-auto">
                        {label ? <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel> : null}

                        {help ? <FieldHelp>{help}</FieldHelp> : null}

                        <FieldError error={error}>{renderError}</FieldError>
                    </div>

                    {children}
                </div>
            )}
        </FieldTooltip>
    );
}
