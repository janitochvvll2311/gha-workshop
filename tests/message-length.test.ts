import { expect, test } from "bun:test";
import { ChatValidationError, validateMessage } from "../src/chat.ts";

test("rejects messages longer than MAX_MESSAGE_LENGTH", () => {
  expect(() => validateMessage("x".repeat(501))).toThrow(ChatValidationError);
});
