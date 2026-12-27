import assert from "node:assert/strict";
import { test } from "node:test";
import { compiler } from "../src/compiler/compiler";

test("reatribui um booleano sem gerar aspas", () => {
  assert.equal(
    compiler("variavel booleano b = Verdadeiro\nb = Falso"),
    "let b = true\nb = false"
  );
});

test("atribui os dois valores após a declaração e preserva a próxima instrução", () => {
  assert.equal(
    compiler("variavel booleano b\nb = Falso\nb = Verdadeiro\nimprima(b)"),
    "let b\nb = false\nb = true\nconsole.log(b)"
  );
});

test("rejeita atribuições entre tipos incompatíveis", () => {
  assert.throws(() => compiler("variavel numero n\nn = Falso"), SyntaxError);
  assert.throws(() => compiler("variavel texto t\nt = Verdadeiro"), SyntaxError);
  assert.throws(() => compiler("variavel booleano b\nb = 1"), SyntaxError);
  assert.throws(() => compiler("variavel booleano b\nb = 'Falso'"), SyntaxError);
});

test("não permite reatribuir uma constante booleana", () => {
  assert.throws(
    () => compiler("constante booleano b = Verdadeiro\nb = Falso"),
    SyntaxError
  );
});
