import { expect, test } from "bun:test";
import { ChatValidationError, validateMessage } from "../src/chat.ts";

test("accepts a normal message", () => {
  expect(validateMessage("hola")).toBe("hola");
});

test("rejects oversized message", () => {
  expect(() => validateMessage("x".repeat(501))).toThrow(ChatValidationError);
});
