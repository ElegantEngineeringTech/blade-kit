import type { ReactNode } from "react";
import Popover, { type PopoverProps } from "./Popover";

type TooltipProps = Omit<PopoverProps, "children" | "popover"> & {
    children: (props: {
        trigger: Record<string, unknown>;
        show: () => void;
        hide: () => void;
    }) => ReactNode;
    tooltip?: ReactNode;
};

export default function Tooltip({
    children,
    tooltip,
    trap = false,
    placement = "top",
    backdrop = false,
    role = "tooltip",
    ...props
}: TooltipProps) {
    return (
        <Popover
            {...props}
            trap={trap}
            placement={placement}
            backdrop={backdrop}
            role={role}
            popover={() => <div className="el-tooltip">{tooltip}</div>}
        >
            {({ trigger, show, hide }) =>
                children({
                    trigger: {
                        ...trigger,
                        onMouseEnter: show,
                        onMouseLeave: hide,
                        onFocus: show,
                        onBlur: hide,
                    },
                    show,
                    hide,
                })
            }
        </Popover>
    );
}
