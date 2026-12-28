import { expect, test } from "bun:test";
import { validateMessage } from "../src/chat.ts";

test("allows 450 char message", () => {
  expect(validateMessage("x".repeat(450)).length).toBe(450);
});
