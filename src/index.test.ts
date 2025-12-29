import { describe, expect, it } from "bun:test";

describe("example test suite", () => {
  it("should pass a basic test", () => {
    expect(1 + 1).toBe(2);
  });

  it("should work with async code", async () => {
    const result = await Promise.resolve("hello");
    expect(result).toBe("hello");
  });
});
