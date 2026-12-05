import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

type DemoSectionProps = Omit<ComponentProps<"div">, "title"> & {
    title: string;
    description?: ReactNode;
};

/** A titled block on a component page. Other props (e.g. className) go to the preview panel. */
export default function DemoSection({
    title,
    description,
    className,
    children,
    ...props
}: DemoSectionProps) {
    const id = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    return (
        <section id={id} className="scroll-mt-6">
            <h2 className="font-semibold">
                <a href={`#${id}`} className="hover:underline">
                    {title}
                </a>
            </h2>

            {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}

            <div
                {...props}
                className={clsx(
                    "mt-3 flex flex-wrap items-end gap-3 rounded-xl border border-gray-200 bg-white p-6",
                    className,
                )}
            >
                {children}
            </div>
        </section>
    );
}
