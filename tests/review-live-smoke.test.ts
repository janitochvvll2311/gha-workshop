import { describe, expect, test } from "bun:test";

import { applyDiscount } from "../src/review-live-smoke";

describe("applyDiscount", () => {
  test("subtracts the requested percentage", () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });
});
