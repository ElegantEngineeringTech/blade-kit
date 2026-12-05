import type { ReactNode } from "react";
import Tooltip from "./Tooltip";

type FieldTooltipProps = {
    tooltip?: ReactNode;
    children: (props: { trigger: Record<string, unknown> }) => ReactNode;
};

export default function FieldTooltip({ tooltip, children }: FieldTooltipProps) {
    if (!tooltip) return children({ trigger: {} });

    return <Tooltip tooltip={tooltip}>{({ trigger }) => children({ trigger })}</Tooltip>;
}
