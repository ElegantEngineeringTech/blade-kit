<script setup lang="ts">
import { Button, ButtonContent, ButtonIcon, Select } from "@/vue/index";
import { components, currentSlug, url } from "../registry";

withDefaults(
    defineProps<{
        title: string;
        description?: string;
        tags?: string[];
    }>(),
    {
        tags: () => [],
    },
);

const current = currentSlug();
const index = components.findIndex((component) => component.slug === current);
const previous = index > 0 ? components[index - 1] : undefined;
const next = components[index + 1];

function navigate(event: Event) {
    window.location.href = (event.target as HTMLSelectElement).value;
}
</script>

<template>
    <div class="flex min-h-screen">
        <aside
            class="sticky top-0 hidden h-screen w-56 shrink-0 flex-col gap-4 overflow-y-auto border-r border-gray-200 p-3 md:flex"
        >
            <a :href="url()" class="flex items-center gap-2 px-3 py-2 font-semibold">
                <iconify-icon icon="lucide:arrow-left"></iconify-icon>
                Blade Kit · Vue
            </a>

            <nav class="flex flex-col gap-0.5">
                <Button
                    v-for="component in components"
                    :key="component.slug"
                    tag="a"
                    :href="url(component.slug)"
                    size="sm"
                    :color="component.slug === current ? 'white' : 'transparent'"
                    class="w-full rounded-md"
                    :class="
                        component.slug === current
                            ? 'font-semibold shadow-sm ring-1 ring-inset'
                            : 'text-gray-600 hover:bg-gray-200/60 hover:text-gray-900'
                    "
                    :aria-current="component.slug === current ? 'page' : undefined"
                >
                    <ButtonContent>{{ component.name }}</ButtonContent>
                </Button>
            </nav>
        </aside>

        <main class="min-w-0 grow">
            <!-- Mobile navigation -->
            <div class="flex items-center gap-2 border-b border-gray-200 p-3 md:hidden">
                <Button
                    tag="a"
                    :href="url()"
                    color="white"
                    size="sm"
                    class="rounded-md ring-1 ring-inset"
                    aria-label="All components"
                >
                    <ButtonIcon>
                        <iconify-icon icon="lucide:arrow-left"></iconify-icon>
                    </ButtonIcon>
                </Button>

                <Select
                    size="sm"
                    class="grow rounded-md ring-1 ring-inset"
                    aria-label="Component"
                    :default-value="url(current)"
                    @change="navigate"
                >
                    <option
                        v-for="component in components"
                        :key="component.slug"
                        :value="url(component.slug)"
                    >
                        {{ component.name }}
                    </option>
                </Select>
            </div>

            <header class="border-b border-gray-200 px-6 py-10">
                <div class="mx-auto max-w-5xl">
                    <h1 class="text-3xl font-bold tracking-tight">{{ title }}</h1>

                    <p v-if="description" class="mt-2 max-w-2xl text-gray-600">
                        {{ description }}
                    </p>

                    <div v-if="tags.length" class="mt-4 flex flex-wrap gap-1.5">
                        <code
                            v-for="tag in tags"
                            :key="tag"
                            class="rounded-md bg-gray-200/70 px-2 py-1 font-mono text-xs text-gray-700"
                            >&lt;{{ tag }}&gt;</code
                        >
                    </div>
                </div>
            </header>

            <div class="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-10">
                <slot />
            </div>

            <footer
                class="mx-auto flex max-w-5xl justify-between gap-3 border-t border-gray-200 px-6 py-6"
            >
                <Button
                    v-if="previous"
                    tag="a"
                    :href="url(previous.slug)"
                    color="white"
                    class="rounded-md ring-1 ring-inset"
                >
                    <ButtonIcon>
                        <iconify-icon icon="lucide:arrow-left"></iconify-icon>
                    </ButtonIcon>
                    <ButtonContent>{{ previous.name }}</ButtonContent>
                </Button>
                <span v-else></span>

                <Button
                    v-if="next"
                    tag="a"
                    :href="url(next.slug)"
                    color="white"
                    class="rounded-md ring-1 ring-inset"
                >
                    <ButtonContent>{{ next.name }}</ButtonContent>
                    <ButtonIcon>
                        <iconify-icon icon="lucide:arrow-right"></iconify-icon>
                    </ButtonIcon>
                </Button>
            </footer>
        </main>
    </div>
</template>
