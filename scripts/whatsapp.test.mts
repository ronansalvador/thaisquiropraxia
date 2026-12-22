import assert from "node:assert/strict";
import { test } from "node:test";
import { whatsappUrl, bookingMessage, safeInstagram } from "../src/lib/whatsapp.ts";

test("não redireciona para número vazio ou inválido", () => {
  for (const number of ["", "0000", "+55 11", "https://example.org"]) assert.equal(whatsappUrl(number, "Olá"), null);
});
test("preserva texto e acentos no link de agendamento", () => {
  const message = bookingMessage("em domicílio");
  const url = new URL(whatsappUrl("5511999999999", message)!);
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.searchParams.get("text"), message);
  assert.match(message, /domicílio/);
});
test("aceita apenas URLs https do Instagram", () => {
  assert.equal(safeInstagram("https://instagram.com/perfil"), "https://instagram.com/perfil");
  assert.equal(safeInstagram("https://instagram.com.evil.test/a"), null);
  assert.equal(safeInstagram("javascript:alert(1)"), null);
  assert.equal(safeInstagram(""), null);
});
