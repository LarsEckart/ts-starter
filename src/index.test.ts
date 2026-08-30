// oxlint-disable vitest/prefer-importing-vitest-globals -- This project runs tests with Bun, not Vitest.
// oxlint-disable oxc/no-async-await -- The Bun test API uses async functions for promise-based tests.
import { describe, expect, it } from "bun:test";

const firstAddend = 1,
  secondAddend = 1,
  sum = 2;

describe("example test suite", () => {
  it("should pass a basic test", () => {
    expect(firstAddend + secondAddend).toBe(sum);
  });

  it("should work with async code", async () => {
    const result = await Promise.resolve("hello");
    expect(result).toBe("hello");
  });
});
