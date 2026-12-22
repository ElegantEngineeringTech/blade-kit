import clsx from "clsx";
import type { ReactNode } from "react";

/** Every value of the shared color and variant props (see resources/css/components/shared.css). */
const allColors = [
    "white",
    "black",
    "gray",
    "sky",
    "emerald",
    "rose",
    "purple",
    "yellow",
    "amber",
    "glass",
    "transparent",
];
const allVariants = ["solid", "light", "elevated"];

type DemoMatrixProps = {
    colors?: string[];
    columns?: string[];
    children: (color: string, column: string) => ReactNode;
};

/** A table with one row per color and one column per variant. children renders each combination. */
export default function DemoMatrix({
    colors = allColors,
    columns = allVariants,
    children,
}: DemoMatrixProps) {
    return (
        <div className="w-full overflow-x-auto">
            <table className="w-full border-separate border-spacing-0 text-left">
                <thead>
                    <tr>
                        <th scope="col" className="sticky -left-px z-20 w-24 bg-white pr-3 pb-2">
                            <span className="sr-only">color</span>
                        </th>
                        {columns.map((column) => (
                            <th
                                key={column}
                                scope="col"
                                className="px-3 pb-2 text-sm font-semibold"
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {colors.map((color) => (
                        <tr key={color}>
                            {/* Stays visible when the table scrolls sideways */}
                            <th
                                scope="row"
                                className="sticky -left-px z-20 border-t border-gray-100 bg-white py-3 pr-3 font-mono text-xs font-normal text-gray-500"
                            >
                                {color}
                            </th>
                            {columns.map((column) => (
                                <td key={column} className="border-t border-gray-100 px-3 py-3">
                                    {/* Colors that would vanish on the white panel get a backdrop */}
                                    <div
                                        className={clsx(
                                            "flex items-center gap-3",
                                            ["white", "glass", "transparent"].includes(color) &&
                                                "-mx-2 rounded-lg p-2",
                                            ["white", "transparent"].includes(color) &&
                                                "bg-gray-200/70",
                                            color === "glass" && "demo-mesh",
                                        )}
                                    >
                                        {children(color, column)}
                                    </div>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
