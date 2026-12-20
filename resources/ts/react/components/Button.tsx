import clsx from "clsx";
import type {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    ElementType,
    LabelHTMLAttributes,
    ReactNode,
    Ref,
} from "react";
import ButtonBadge from "./ButtonBadge";
import ButtonIcon from "./ButtonIcon";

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
    offset?: boolean;
    badge?: number;
    children?: ReactNode;
    before?: ReactNode;
    input?: ReactNode;
    icon?: ReactNode;
    iconRight?: ReactNode;
    loader?: ReactNode;
    after?: ReactNode;
} & Omit<
    ButtonHTMLAttributes<ButtonElement> &
        LabelHTMLAttributes<ButtonElement> &
        // For tag="a": href, target, rel…
        AnchorHTMLAttributes<ButtonElement>,
    "children" | "type" | "color" | "download"
>;

export default function Button({
    tag,
    type,
    size = "base",
    color,
    variant = "solid",
    colorChecked,
    variantChecked = "solid",
    disabled = false,
    loading = false,
    download,
    offset = true,
    badge,

    children,
    before,
    input,
    icon,
    iconRight,
    loader,
    after,

    className,
    ...attributes
}: ButtonProps) {
    const computedTag = tag ?? (input ? "label" : "button");

    const computedType = type ?? (computedTag === "button" ? "button" : undefined);

    const Component = computedTag;

    return (
        <Component
            {...attributes}
            className={clsx(
                "el-button el-spacing el-text el-bg el-ring el-outline el-border el-shadow",
                className,
            )}
            data-size={size}
            data-color={color}
            data-variant={variant}
            data-color-checked={colorChecked}
            data-variant-checked={colorChecked ? variantChecked : undefined}
            disabled={disabled || undefined}
            type={computedType}
            download={download || undefined}
            data-loading={loading || undefined}
            aria-busy={loading || undefined}
        >
            {before}
            {input}

            {icon && (
                <ButtonIcon offset={offset} badge={badge}>
                    {icon}
                </ButtonIcon>
            )}

            {children && (
                <span
                    className={clsx(
                        "el-button-content",
                        icon && offset && "ml-2",
                        iconRight && offset && "mr-2",
                    )}
                >
                    {children}

                    {!icon && badge ? <ButtonBadge count={badge} /> : null}
                </span>
            )}

            {iconRight && <ButtonIcon offset={offset}>{iconRight}</ButtonIcon>}

            <span className="el-loader">
                <span className="el-loader-spin" aria-hidden="true"></span>
                {loader}
            </span>

            {after}
        </Component>
    );
}
