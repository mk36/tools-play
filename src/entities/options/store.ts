import { defineStore } from "pinia"
import { ref } from "vue"

export const useOptionsStore = defineStore('options', () => {

  const types = ref<string[]>([
    "Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting", "Poison", "Ground", "Flying", "Psychic", "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy"
  ]);

  const personalities = ref<string[]>([
      "friendly",
  "aggressive",
  "passive",
  "assertive",
  "curious",
  "helpful",
  "sarcastic",
  "empathetic",
  "impatient",
  "cooperative",
  "competitive",
  "honest",
  "deceptive",
  "loyal",
  "rebellious",
  "playful",
  "serious",
  "optimistic",
  "pessimistic",
  "sleepy",
  "shy",
  "grumpy"
  ]);

  const shapeTypes = ref<string[]>([
      "round",
  "square",
  "rectangular",
  "triangular",
  "oval",
  "cylindrical",
  "spherical",
  "conical",
  "flat",
  "curved",
  "tall",
  "short",
  "wide",
  "narrow",
  "irregular",
  "symmetrical",
  "asymmetrical",
  "spiral",
  "diamond",
  "hexagonal"
  ])

  return { types, personalities, shapeTypes }
})