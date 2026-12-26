import { expect, test } from "bun:test";
import { validateMessage } from "../src/chat.ts";

test("allows a short message", () => {
  expect(validateMessage("hola")).toBe("hola");
});
