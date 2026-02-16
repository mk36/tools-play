<script setup lang="ts">
const model = defineModel<string | number>({required: true});

type Props = {
    placeholder?: string
}

defineProps<Props>();
</script>

<template>
    <input class="border rounded-sm p-3" v-model="model" type="text" :placeholder="placeholder">
</template>