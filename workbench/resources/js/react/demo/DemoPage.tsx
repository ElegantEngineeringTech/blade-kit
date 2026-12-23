import clsx from "clsx";
import type { ReactNode } from "react";
import { Button, ButtonContent, ButtonIcon, Select } from "@/react/index";
import { components, currentSlug, url } from "../registry";

type DemoPageProps = {
    title: string;
    description?: ReactNode;
    tags?: string[];
    children?: ReactNode;
};

export default function DemoPage({ title, description, tags = [], children }: DemoPageProps) {
    const current = currentSlug();
    const index = components.findIndex((component) => component.slug === current);
    const previous = index > 0 ? components[index - 1] : undefined;
    const next = components[index + 1];

    return (
        <div className="flex min-h-screen">
            <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col gap-4 overflow-y-auto border-r border-gray-200 p-3 md:flex">
                <a href={url()} className="flex items-center gap-2 px-3 py-2 font-semibold">
                    <iconify-icon icon="lucide:arrow-left" />
                    Blade Kit · React
                </a>

                <nav className="flex flex-col gap-0.5">
                    {components.map((component) => (
                        <Button
                            key={component.slug}
                            tag="a"
                            href={url(component.slug)}
                            size="sm"
                            color={component.slug === current ? "white" : "transparent"}
                            className={clsx(
                                "w-full rounded-md",
                                component.slug === current
                                    ? "font-semibold shadow-sm ring-1 ring-inset"
                                    : "text-gray-600 hover:bg-gray-200/60 hover:text-gray-900",
                            )}
                            aria-current={component.slug === current ? "page" : undefined}
                        >
                            <ButtonContent>{component.name}</ButtonContent>
                        </Button>
                    ))}
                </nav>
            </aside>

            <main className="min-w-0 grow">
                {/* Mobile navigation */}
                <div className="flex items-center gap-2 border-b border-gray-200 p-3 md:hidden">
                    <Button
                        tag="a"
                        href={url()}
                        color="white"
                        size="sm"
                        className="rounded-md ring-1 ring-inset"
                        aria-label="All components"
                    >
                        <ButtonIcon>
                            <iconify-icon icon="lucide:arrow-left" />
                        </ButtonIcon>
                    </Button>

                    <Select
                        size="sm"
                        className="grow rounded-md ring-1 ring-inset"
                        aria-label="Component"
                        defaultValue={url(current)}
                        onChange={(event) => {
                            window.location.href = event.currentTarget.value;
                        }}
                    >
                        {components.map((component) => (
                            <option key={component.slug} value={url(component.slug)}>
                                {component.name}
                            </option>
                        ))}
                    </Select>
                </div>

                <header className="border-b border-gray-200 px-6 py-10">
                    <div className="mx-auto max-w-5xl">
                        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

                        {description && (
                            <p className="mt-2 max-w-2xl text-gray-600">{description}</p>
                        )}

                        {tags.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-1.5">
                                {tags.map((tag) => (
                                    <code
                                        key={tag}
                                        className="rounded-md bg-gray-200/70 px-2 py-1 font-mono text-xs text-gray-700"
                                    >
                                        &lt;{tag}&gt;
                                    </code>
                                ))}
                            </div>
                        )}
                    </div>
                </header>

                <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10">{children}</div>

                <footer className="mx-auto flex max-w-5xl justify-between gap-3 border-t border-gray-200 px-6 py-6">
                    {previous ? (
                        <Button
                            tag="a"
                            href={url(previous.slug)}
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                        >
                            <ButtonIcon>
                                <iconify-icon icon="lucide:arrow-left" />
                            </ButtonIcon>
                            <ButtonContent>{previous.name}</ButtonContent>
                        </Button>
                    ) : (
                        <span />
                    )}

                    {next && (
                        <Button
                            tag="a"
                            href={url(next.slug)}
                            color="white"
                            className="rounded-md ring-1 ring-inset"
                        >
                            <ButtonContent>{next.name}</ButtonContent>
                            <ButtonIcon>
                                <iconify-icon icon="lucide:arrow-right" />
                            </ButtonIcon>
                        </Button>
                    )}
                </footer>
            </main>
        </div>
    );
}
