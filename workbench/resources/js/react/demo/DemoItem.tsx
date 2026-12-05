import type { ReactNode } from "react";

type DemoItemProps = {
    label: string;
    children?: ReactNode;
};

/** One labelled variant inside a section preview. */
export default function DemoItem({ label, children }: DemoItemProps) {
    return (
        <div className="flex flex-col items-center gap-2">
            {children}
            <span className="font-mono text-xs text-gray-500">{label}</span>
        </div>
    );
}
