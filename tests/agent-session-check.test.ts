import { expect, test } from "bun:test";
import { validateMessage } from "../src/chat.ts";

test("allows a 500 char message", () => {
  expect(validateMessage("x".repeat(500)).length).toBe(500);
});
