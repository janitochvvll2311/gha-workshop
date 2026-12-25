import { expect, test } from "bun:test";

test("intentional failure for live findings validation", () => {
  expect(1).toBe(2);
});
