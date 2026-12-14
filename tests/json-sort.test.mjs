import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { sortJSONKeys } from '../src/utils/json-sort.mjs';

test('ordena claves anidadas en ambas direcciones sin cambiar arrays', () => {
  const input = '{"z":1,"a":[{"z":2,"a":3}, {"b":4,"a":5}],"m":null}';
  assert.equal(sortJSONKeys(input, 'asc'), `{
    "a": [
        {
            "a": 3,
            "z": 2
        },
        {
            "a": 5,
            "b": 4
        }
    ],
    "m": null,
    "z": 1
}`);
  assert.equal(sortJSONKeys(input, 'desc'), `{
    "z": 1,
    "m": null,
    "a": [
        {
            "z": 2,
            "a": 3
        },
        {
            "b": 4,
            "a": 5
        }
    ]
}`);
});

test('ordena claves numéricas y conserva claves especiales sin añadir propiedades', () => {
  const input = '{"2":2,"10":10,"__proto__":{"b":1,"a":2},"child":{}}';
  const result = sortJSONKeys(input, 'desc');
  assert.ok(result.indexOf('"2"') < result.indexOf('"10"'));
  assert.deepEqual(JSON.parse(result), JSON.parse(input));
});

test('admite valores JSON y reporta errores de sintaxis', () => {
  assert.equal(sortJSONKeys('[{},[],true,null,"texto"]', 'asc'), '[\n    {},\n    [],\n    true,\n    null,\n    "texto"\n]');
  assert.equal(sortJSONKeys('42', 'desc'), '42');
  assert.throws(() => sortJSONKeys('{"a":', 'asc'), SyntaxError);
});
