import { useCallback, useEffect, useRef, useState, type ComponentProps } from "react";
import clsx from "clsx";
import { assignRef } from "./utils";

type TextareaProps = Omit<ComponentProps<"textarea">, "size"> & {
    rows?: number;
    size?: string;
    color?: string;
    variant?: string;
    autocomplete?: string;
    autosized?: boolean;
};

export default function Textarea({
    ref,
    rows = 1,
    size = "md",
    color,
    variant = "solid",
    autocomplete = "off",
    spellCheck = true,
    autosized = false,
    onInput,
    className,
    ...props
}: TextareaProps) {
    const textarea = useRef<HTMLTextAreaElement>(null);
    const [native, setNative] = useState(false);
    // The rendered height (from rows): the textarea never shrinks below it.
    const minHeight = useRef(0);

    const setTextarea = useCallback(
        (element: HTMLTextAreaElement | null) => {
            textarea.current = element;
            assignRef(ref, element);
        },
        [ref],
    );

    const resize = () => {
        if (textarea.current) {
            textarea.current.style.height = `${minHeight.current}px`;
            textarea.current.style.height = `${textarea.current.scrollHeight}px`;
        }
    };

    useEffect(() => {
        const supports = typeof CSS !== "undefined" && CSS.supports("field-sizing: content");
        setNative(supports);

        if (autosized && !supports && textarea.current) {
            textarea.current.style.height = "";
            minHeight.current = textarea.current.getBoundingClientRect().height;
            resize();
        }
    }, [autosized]);

    return (
        <textarea
            {...props}
            // A string: React drops boolean values on attributes it does not know.
            {...{ autosized: autosized ? "" : undefined }}
            ref={setTextarea}
            className={clsx(
                "el-textarea el-color el-size el-text el-bg el-ring el-border el-shadow",
                className,
            )}
            data-size={size}
            data-color={color}
            data-variant={variant}
            rows={rows}
            spellCheck={spellCheck}
            autoComplete={autocomplete}
            data-1p-ignore={autocomplete === "off" || undefined}
            data-bwignore={autocomplete === "off" || undefined}
            data-lpignore={autocomplete === "off" ? "true" : undefined}
            data-form-type={autocomplete === "off" ? "other" : undefined}
            onInput={(event) => {
                if (autosized && !native) resize();
                onInput?.(event);
            }}
        />
    );
}
