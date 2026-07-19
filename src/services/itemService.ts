import axios from "axios";
import type { Item } from "@/types/item";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export async function getItems(): Promise<Item[]> {
  const response = await api.get("/posts");

  return response.data.slice(0, 10);
}

export async function createItem(
  title: string,
  body: string
): Promise<Item> {
  const response = await api.post("/posts", {
    title,
    body,
  });

  return response.data;
}