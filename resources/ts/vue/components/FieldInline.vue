<script setup lang="ts">
import FieldError from "./FieldError.vue";
import FieldHelp from "./FieldHelp.vue";
import FieldLabel from "./FieldLabel.vue";
import FieldTooltip from "./FieldTooltip.vue";

defineOptions({
    inheritAttrs: false,
});

const props = defineProps<{
    label?: string;
    help?: string;
    error?: string | string[] | null;
    tooltip?: string;
    for?: string;
}>();

const slots = defineSlots<{
    default?(props: {}): any;
    label?(props: {}): any;
    help?(props: {}): any;
    error?(props: { message: string | null }): any;
}>();
</script>

<template>
    <FieldTooltip :tooltip="tooltip">
        <template #default="{ trigger }">
            <div v-bind="{ ...$attrs, ...trigger }" class="flex items-start gap-1.5">
                <div class="mr-auto">
                    <FieldLabel v-if="label || slots.label" :for="props.for">
                        <slot name="label">{{ label }}</slot>
                    </FieldLabel>

                    <FieldHelp v-if="help || slots.help">
                        <slot name="help">{{ help }}</slot>
                    </FieldHelp>

                    <FieldError :error="error">
                        <template v-if="slots.error" #default="{ message }">
                            <slot name="error" :message="message" />
                        </template>
                    </FieldError>
                </div>

                <slot />
            </div>
        </template>
    </FieldTooltip>
</template>
