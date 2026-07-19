import { defineStore } from "pinia";
import type { Item } from "@/types/item";
import * as service from "@/services/itemService";

export const useItemStore = defineStore("items", {
  state: () => ({
    items: [] as Item[],
    loading: false,
    error: "",
  }),

  actions: {
    async fetchItems() {
      this.loading = true;
      this.error = "";

      try {
        this.items = await service.getItems();
      } catch (error: any) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },

 async addItem(title: string, body: string) {
  this.loading = true;
  this.error = "";

  try {
    const item = await service.createItem(title, body);

    this.items.unshift(item);
  } catch (error: any) {
    this.error = error.message;
  } finally {
    this.loading = false;
  }
}
  },
});