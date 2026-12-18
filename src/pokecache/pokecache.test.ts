import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("adds and retrieves entries without overwriting distinct keys", () => {
    const cache = new Cache(10000);
    try {
      cache.add("key-1", { name: "canalave-city-area" });
      cache.add("key-2", { name: "eterna-city-area" });

      const first = cache.get<{ name: string }>("key-1");
      const second = cache.get<{ name: string }>("key-2");

      expect(first).toEqual({ name: "canalave-city-area" });
      expect(second).toEqual({ name: "eterna-city-area" });
    } finally {
      cache.stopReapLoop();
    }
  });

  test("returns undefined for missing keys", () => {
    const cache = new Cache(10000);
    try {
      const result = cache.get<string>("non-existent-key");
      expect(result).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });

  test("replaces an existing key's value", () => {
    const cache = new Cache(10000);
    try {
      cache.add("pokemon-1", "bulbasaur");
      expect(cache.get<string>("pokemon-1")).toBe("bulbasaur");

      cache.add("pokemon-1", "ivysaur");
      expect(cache.get<string>("pokemon-1")).toBe("ivysaur");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("keeps fresh entries and reaps expired entries", async () => {
    const interval = 200;
    const cache = new Cache(interval);
    try {
      cache.add("temp-key", "pikachu");

      expect(cache.get<string>("temp-key")).toBe("pikachu");

      await expect
        .poll(() => cache.get<string>("temp-key"), {
          timeout: 2000,
          interval: 50,
        })
        .toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });
});
