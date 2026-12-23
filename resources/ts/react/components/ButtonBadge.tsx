import clsx from "clsx";
import type { ComponentProps } from "react";
import Badge from "./Badge";

export default function ButtonBadge({ count, className, ...props }: ComponentProps<typeof Badge>) {
    if (!count) return null;

    return <Badge {...props} className={clsx("el-button-badge", className)} count={count} />;
}
