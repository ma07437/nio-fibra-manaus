import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const sources = [
  ["chatbot", readFileSync(new URL("../routes/api/chat.ts", import.meta.url), "utf8")],
  ["guia para empresas", readFileSync(new URL("./articles.ts", import.meta.url), "utf8")],
] as const;

const businessPriceLines = (source: string) =>
  source
    .split("\n")
    .filter((line) => /R\$/.test(line) && (/empresarial/i.test(line) || /CNPJ/.test(line)));

test("o plano empresarial custa R$ 170,00 por mês", () => {
  for (const [name, source] of sources) {
    const lines = businessPriceLines(source);
    assert.ok(lines.length > 0, `${name}: preço empresarial não encontrado`);
    for (const line of lines) {
      assert.match(line, /R\$ 170,00\/mês/, `${name}: preço mensal incorreto`);
      assert.doesNotMatch(line, /R\$ 160,00\/mês/, `${name}: preço mensal antigo`);
    }
  }
});

test("o plano empresarial no cartão custa R$ 155,00 por mês", () => {
  for (const [name, source] of sources) {
    const lines = businessPriceLines(source);
    assert.ok(lines.length > 0, `${name}: preço empresarial não encontrado`);
    for (const line of lines) {
      assert.match(line, /R\$ 155,00\/mês no cartão de crédito/, `${name}: preço no cartão incorreto`);
      assert.doesNotMatch(line, /R\$ 145,00\/mês no cartão de crédito/, `${name}: preço no cartão antigo`);
    }
  }
});
