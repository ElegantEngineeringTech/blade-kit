import { useState } from "react";
import { Badge, Button } from "@/react/index";
import DemoItem from "../demo/DemoItem";
import DemoPage from "../demo/DemoPage";
import DemoSection from "../demo/DemoSection";

const colors = [
    { color: "rose", variant: "solid" },
    { color: "sky", variant: "solid" },
    { color: "emerald", variant: "solid" },
    { color: "amber", variant: "solid" },
    { color: "purple", variant: "solid" },
    { color: "black", variant: "solid" },
    { color: "gray", variant: "solid" },
    { color: "white", variant: "solid" },
    { color: "rose", variant: "light" },
    { color: "sky", variant: "light" },
    { color: "black", variant: "elevated" },
    { color: "sky", variant: "elevated" },
    { color: "rose", variant: "elevated" },
];

const counts = [2, 9, 42, 99, 100, 1500];

export default function BadgePage() {
    const [unread, setUnread] = useState(3);

    return (
        <DemoPage
            title="Badge"
            description="A counter or dot for notifications. Counts of 0 or 1 render a dot, larger counts are capped at max. rose by default."
            tags={["Badge"]}
        >
            <DemoSection title="Dot" description="count 0 or 1 renders a dot.">
                <DemoItem label="count 0">
                    <Badge />
                </DemoItem>
                <DemoItem label="count 1">
                    <Badge count={1} />
                </DemoItem>
            </DemoSection>

            <DemoSection title="Counts">
                {counts.map((count) => (
                    <DemoItem key={count} label={`count ${count}`}>
                        <Badge count={count} />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection title="Max" description="Above max, the badge shows max+.">
                <DemoItem label="count 12, max 9">
                    <Badge count={12} max={9} />
                </DemoItem>
                <DemoItem label="count 120, max 99">
                    <Badge count={120} />
                </DemoItem>
                <DemoItem label="count 1200, max 999">
                    <Badge count={1200} max={999} />
                </DemoItem>
            </DemoSection>

            <DemoSection title="Negative counts">
                <DemoItem label="count -3">
                    <Badge count={-3} />
                </DemoItem>
                <DemoItem label="count -150">
                    <Badge count={-150} />
                </DemoItem>
            </DemoSection>

            <DemoSection title="Colors">
                {colors.map((item) => (
                    <DemoItem
                        key={`${item.color}-${item.variant}`}
                        label={
                            item.variant !== "solid"
                                ? `${item.color} (${item.variant})`
                                : item.color
                        }
                    >
                        <Badge count={5} color={item.color} variant={item.variant} />
                    </DemoItem>
                ))}
            </DemoSection>

            <DemoSection
                title="Accessible label"
                description="label adds screen-reader text and hides the visual number from assistive tech."
            >
                <DemoItem label="label: 3 unread messages">
                    <Badge count={3} label="3 unread messages" />
                </DemoItem>
                <DemoItem label="dot + label: New">
                    <Badge label="New" />
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="Reactive count"
                description="count is a regular prop. It switches between dot and number as it changes."
            >
                <DemoItem label={`count ${unread}`}>
                    <div className="flex items-center gap-3">
                        <Button
                            size="sm"
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                            aria-label="Decrease"
                            onClick={() => setUnread((count) => count - 1)}
                            icon={<iconify-icon icon="lucide:minus" />}
                        />
                        <Badge count={unread} max={9} />
                        <Button
                            size="sm"
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                            aria-label="Increase"
                            onClick={() => setUnread((count) => count + 1)}
                            icon={<iconify-icon icon="lucide:plus" />}
                        />
                    </div>
                </DemoItem>
            </DemoSection>

            <DemoSection
                title="On buttons"
                description="Buttons have a badge prop that positions it for you. See the Button page for more."
            >
                <DemoItem label="icon, dot">
                    <Button
                        color="white"
                        className="rounded-full ring-1 ring-inset"
                        badge={1}
                        aria-label="Notifications"
                        icon={<iconify-icon icon="lucide:bell" />}
                    />
                </DemoItem>

                <DemoItem label="icon, count">
                    <Button
                        color="white"
                        size="xl"
                        className="rounded-full ring-1 ring-inset"
                        badge={8}
                        aria-label="Messages"
                        icon={<iconify-icon icon="lucide:messages-square" />}
                    />
                </DemoItem>

                <DemoItem label="label, count">
                    <Button color="white" className="rounded-md ring-1 ring-inset" badge={24}>
                        <span className="pr-4">Inbox</span>
                    </Button>
                </DemoItem>
            </DemoSection>

            <DemoSection title="Positioned" description="Anywhere else, position it yourself.">
                <div className="relative">
                    <span className="flex size-12 items-center justify-center rounded-full bg-sky-500 font-bold text-white">
                        JD
                    </span>
                    <Badge color="emerald" className="absolute right-0 bottom-0" label="Online" />
                </div>

                <div className="relative">
                    <span className="flex size-12 items-center justify-center rounded-lg bg-gray-200">
                        <iconify-icon icon="lucide:shopping-cart" className="text-2xl" />
                    </span>
                    <Badge
                        count={3}
                        color="black"
                        className="absolute -top-2 -right-2"
                        label="3 items in cart"
                    />
                </div>
            </DemoSection>
        </DemoPage>
    );
}
