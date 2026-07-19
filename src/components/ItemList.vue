<script setup lang="ts">
import { onMounted } from "vue";
import { useItemStore } from "@/stores/itemStore";

const store = useItemStore();

onMounted(() => {
  store.fetchItems();
});
</script>

<template>
  <div class="card">

    <h2>Items</h2>

    <p v-if="store.loading">
      Loading...
    </p>

    <p
      class="error"
      v-else-if="store.error"
    >
      {{ store.error }}
    </p>

   <ul v-if="store.items.length">
  <li
    v-for="item in store.items"
    :key="item.id"
  >
    <div>
      <h3>{{ item.title }}</h3>

      <p>{{ item.body }}</p>
    </div>
  </li>
</ul>

  </div>
</template>