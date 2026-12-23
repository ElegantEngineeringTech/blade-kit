<script setup lang="ts">
import Badge from "./Badge.vue";

defineProps<{
    count?: number;
}>();
</script>

<template>
    <Badge v-if="count" class="el-button-badge" :count="count" />
</template>
