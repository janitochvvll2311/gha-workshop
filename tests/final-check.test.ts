import { expect, test } from "bun:test";
import { validateMessage } from "../src/chat.ts";

test("allows 499 char message", () => {
  expect(validateMessage("x".repeat(499)).length).toBe(499);
});
