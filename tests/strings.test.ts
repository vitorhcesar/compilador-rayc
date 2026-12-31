import assert from "node:assert/strict";
import { test } from "node:test";
import { compiler } from "../src/compiler/compiler";

test("preserva o apóstrofo ao declarar uma variável de texto", () => {
  assert.equal(
    compiler("variavel texto t = \"d'agua\"\nimprima(t)"),
    "let t = \"d'agua\"\nconsole.log(t)"
  );
});

test("escapa a barra invertida em um texto passado a imprima", () => {
  assert.equal(compiler('imprima("a\\tb")'), 'console.log("a\\\\tb")');
});

test("escapa a barra invertida ao reatribuir um texto", () => {
  assert.equal(
    compiler('variavel texto t = "x"\nt = "a\\tb"'),
    'let t = "x"\nt = "a\\\\tb"'
  );
});
