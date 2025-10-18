import { API_URL } from "../utils/constants";

export async function getGames() {
  const result = await fetch(API_URL);
  return result.json();
}