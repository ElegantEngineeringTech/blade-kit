<script setup lang="ts">
import { defineAsyncComponent } from "vue";
import IndexPage from "./pages/IndexPage.vue";
import { components, currentSlug, url } from "./registry";

const slug = currentSlug();
const entry = components.find((component) => component.slug === slug);
const page = entry ? defineAsyncComponent(entry.page) : null;

document.title = entry ? `${entry.name} · Vue · Blade Kit` : "Vue · Blade Kit";
</script>

<template>
    <IndexPage v-if="!slug" />
    <component :is="page" v-else-if="page" />
    <div v-else class="flex min-h-screen flex-col items-center justify-center gap-3">
        <p class="font-semibold">No Vue demo for “{{ slug }}”.</p>
        <a :href="url()" class="text-sm text-gray-600 underline">All components</a>
    </div>
</template>
