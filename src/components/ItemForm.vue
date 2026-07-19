<script setup lang="ts">
import { ref } from "vue";
import { useItemStore } from "@/stores/itemStore";

const store = useItemStore();

const title = ref("");
const body = ref("");

const validation = ref("");

async function submit() {
  validation.value = "";

  if (!title.value.trim() || !body.value.trim()) {
    validation.value = "All fields are required.";
    return;
  }

  await store.addItem(title.value, body.value);

  if (!store.error) {
    title.value = "";
    body.value = "";
  }
}
</script>
<template>
  <div class="card">
    <h2>Create Post</h2>

    <input
      v-model="title"
      placeholder="Title"
    />

    <textarea
      v-model="body"
      placeholder="Body"
      rows="4"
    ></textarea>

    <p
      class="validation"
      v-if="validation"
    >
      {{ validation }}
    </p>

    <button
      @click="submit"
      :disabled="store.loading"
    >
      {{ store.loading ? "Creating..." : "Create" }}
    </button>
  </div>
</template>