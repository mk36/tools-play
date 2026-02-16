<script setup lang="ts">
import { computed, ref } from 'vue';
import { Input } from '~/shared';

const pixelValue = ref(0);

const tailwindClass = computed(() => {
    const rem = pixelValue.value /16;
    const tailwindClass = rem * 4;

    navigator.clipboard.writeText(tailwindClass.toString());

    return tailwindClass;
})
</script>

<template>
    <div class="p-8 grid grid-cols-1 gap-4 max-w-[400px]">
        <h2 class="text-3xl">Enter Pixel value</h2>
        <Input v-model="pixelValue" />
        <p class="text-3xl">Your Tailwind Class</p>
        <div class="text-5xl font-bold">{{ tailwindClass }}</div>
    </div>
</template>