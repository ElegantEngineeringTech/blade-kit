import clsx from "clsx";
import type {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    ElementType,
    LabelHTMLAttributes,
    Ref,
} from "react";

type ButtonElement = HTMLButtonElement | HTMLLabelElement | HTMLAnchorElement;

type ButtonProps = {
    ref?: Ref<HTMLElement>;
    tag?: ElementType;
    type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
    size?: string;
    color?: string;
    variant?: string;
    colorChecked?: string;
    variantChecked?: string;
    disabled?: boolean;
    loading?: boolean;
    download?: boolean | string;
} & Omit<
    ButtonHTMLAttributes<ButtonElement> &
        LabelHTMLAttributes<ButtonElement> &
        // For tag="a": href, target, rel…
        AnchorHTMLAttributes<ButtonElement>,
    "type" | "color" | "download"
>;

export default function Button({
    tag: Component = "button",
    type = Component === "button" ? "button" : undefined,
    size = "md",
    color = "white",
    variant = "solid",
    colorChecked,
    variantChecked = "solid",
    disabled = false,
    loading = false,
    download,
    className,
    ...attributes
}: ButtonProps) {
    return (
        <Component
            {...attributes}
            className={clsx(
                "el-button el-color el-size el-text el-bg el-ring el-border el-shadow",
                className,
            )}
            data-size={size}
            data-color={color}
            data-variant={variant}
            data-color-checked={colorChecked}
            data-variant-checked={colorChecked ? variantChecked : undefined}
            disabled={disabled || undefined}
            type={type}
            download={download || undefined}
            data-loading={loading || undefined}
            aria-busy={loading || undefined}
        />
    );
}
