import test from "node:test";
import assert from "node:assert/strict";
import { language } from "../src/language.ts";
test("idioma manual prevalece sobre navegador", () =>
  assert.equal(language("en", "pt-BR"), "en"));
test("detecta português e usa inglês para demais idiomas", () => {
  assert.equal(language(null, "pt-PT"), "pt");
  assert.equal(language("invalid", "de"), "en");
});
