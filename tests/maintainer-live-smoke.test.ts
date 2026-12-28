import { describe, expect, test } from "bun:test";

import { applyDiscount } from "../src/maintainer-live-smoke";

describe("applyDiscount", () => {
  test("subtracts the requested percentage from the total", () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });
});
