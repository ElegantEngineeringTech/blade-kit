<script setup lang="ts">
import { useAccordion } from "./accordion";

// The attributes go on the inner element: padding on the one that collapses
// would stay visible while closed.
defineOptions({
    inheritAttrs: false,
});

const accordion = useAccordion("AccordionContent");
</script>

<template>
    <!--
        The collapse is pure CSS (see accordion.css), driven by the hidden attribute.

        hidden="until-found" hides collapsed content with content-visibility: hidden,
        which keeps it out of the tab order and accessibility tree but lets find in
        page (and links to an id inside) match it: the browser then fires beforematch,
        which expands the accordion. Browsers without until-found treat it as plain hidden.
    -->
    <div
        :id="accordion.id"
        class="el-accordion-content"
        data-collapse="css"
        :hidden="accordion.expanded.value ? false : 'until-found'"
        @beforematch="accordion.expanded.value = true"
    >
        <div v-bind="$attrs">
            <slot />
        </div>
    </div>
</template>
