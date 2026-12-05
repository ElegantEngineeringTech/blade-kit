import clsx from "clsx";
import type { ComponentProps } from "react";

type DemoCellProps = ComponentProps<"div"> & {
    title: string;
    href: string;
};

/**
 * A square on the index grid: title + link to the component page, then a centered example.
 * Other props (e.g. className) go to the example area.
 */
export default function DemoCell({ title, href, className, children, ...props }: DemoCellProps) {
    return (
        <div className="flex aspect-square flex-col border-r border-b border-gray-200">
            <a href={href} className="group flex items-center justify-between p-3">
                <h2 className="font-semibold">{title}</h2>
                <span className="flex items-center gap-1 text-sm text-gray-400 transition-colors group-hover:text-gray-900">
                    View all
                    <iconify-icon
                        icon="lucide:arrow-right"
                        className="transition-transform group-hover:translate-x-0.5"
                    />
                </span>
            </a>

            <div
                {...props}
                className={clsx(
                    "flex min-h-0 grow flex-col items-center justify-center gap-3 p-6",
                    className,
                )}
            >
                {children}
            </div>
        </div>
    );
}
