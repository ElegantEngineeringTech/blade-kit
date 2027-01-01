import clsx from "clsx";
import type { ComponentProps, ElementType } from "react";

type ChoiceLabelProps<T extends ElementType = "label"> = {
    tag?: T;
    htmlFor?: string;
} & Omit<ComponentProps<T>, "htmlFor">;

export default function ChoiceLabel<T extends ElementType = "label">({
    tag,
    htmlFor,
    className,
    ...props
}: ChoiceLabelProps<T>) {
    const Component = tag ?? (htmlFor ? "label" : "span");

    return (
        <Component {...props} htmlFor={htmlFor} className={clsx("el-choice-label", className)} />
    );
}
