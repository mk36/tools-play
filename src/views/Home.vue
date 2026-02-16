<script setup lang="ts">
import { useOptionsStore } from '~/entities/options/store';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

const optionStore = useOptionsStore();
const { types, personalities, shapeTypes } = storeToRefs(optionStore);

    const randomType = ref<string>();
    const randomPersonality = ref<string>();
    const randomShape = ref<string>();

    function getRandomElement<T>(array: T[]) {
  const index = Math.floor(Math.random() * array.length);
  return array[index];
}

function generateRandomOptions() {
    randomType.value = getRandomElement(types.value)
    randomPersonality.value = getRandomElement(personalities.value)
    randomShape.value = getRandomElement(shapeTypes.value)
}
</script>

<template>
    <div class="grid grid-cols-1 gap-4 max-w-[500px] mx-auto py-4">
        <p class="text-primary font-bold">Create to design</p>
        <button class="border rounded-sm" @click="generateRandomOptions">Generate Creature</button>
        <div class="grid grid-cols-1 gap-4">
            <p class="grid grid-cols-[130px_1fr]"><span class="font-bold">Type: </span>{{ randomType }}</p>
            <p class="grid grid-cols-[130px_1fr]"><span class="font-bold">Personality:</span> {{ randomPersonality }}</p>
            <p class="grid grid-cols-[130px_1fr]"><span class="font-bold">Shape:</span> {{ randomShape }}</p>
        </div>
    </div>
</template>