import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularLiquidoCompleto } from '../js/calculos.js';
import { CONFIG_DEFAULT, TRAMOS_IMPUESTO, loadConfig, saveConfig } from '../js/config.js';

// December 2026: UF of the 30th and UTM of the month. Fixed here so a new default does not move the results.
const config = { ...CONFIG_DEFAULT, UF: 41670.46, UTM: 72802 };
const TOPE = 90 * config.UF;
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1, `${actual} is not ${expected}`);

// Table of January 2027 of the SII, in pesos: upper limit and amount to subtract of each bracket.
test('the brackets and the default UTM give the official table of January 2027', () => {
    const official = [
        [988726.5, 0],
        [2197170.0, 39549.06],
        [3661950.0, 127435.86],
        [5126730.0, 328843.11],
        [6591510.0, 815882.46],
        [8788680.0, 1303654.20],
        [22704090.0, 1707933.48],
    ];
    official.forEach(([hasta, rebaja], i) => {
        near(TRAMOS_IMPUESTO[i].hasta * CONFIG_DEFAULT.UTM, hasta);
        near(TRAMOS_IMPUESTO[i].rebaja * CONFIG_DEFAULT.UTM, rebaja);
    });
});

test('takes off the 10% contribution plus the fee of the fund', () => {
    const r = calcularLiquidoCompleto(1500000, 0.0144, 'fonasa', 0, 'indefinido', config);
    near(r.afp, 171600);
    near(r.salud, 105000);
    near(r.cesantia, 9000);
    near(r.baseTributable, 1214400);
    near(r.impuesto, 1214400 * 0.04 - 39313.08);
    near(r.liquido, 1205137.08);
});

test('the employer pays unemployment insurance on a fixed-term contract', () => {
    assert.equal(calcularLiquidoCompleto(1500000, 0.0144, 'fonasa', 0, 'plazo_fijo', config).cesantia, 0);
});

test('each contribution stops at its own cap', () => {
    const r = calcularLiquidoCompleto(10000000, 0.0144, 'fonasa', 0, 'indefinido', config);
    near(r.afp, TOPE * 0.1144);
    near(r.salud, TOPE * 0.07);
    near(r.cesantia, 135.2 * config.UF * 0.006);
});

test('a health plan above the legal limit is paid in full but lowers the tax only up to the limit', () => {
    const r = calcularLiquidoCompleto(5000000, 0.0144, 'isapre', 10, 'plazo_fijo', config);
    near(r.salud, 10 * config.UF);
    near(r.baseTributable, 5000000 - r.afp - TOPE * 0.07);
    near(r.liquido, 5000000 - r.afp - r.salud - r.impuesto);
});

test('income above 310 UTM pays the 40% bracket of the SII table', () => {
    const r = calcularLiquidoCompleto(30000000, 0.0144, 'fonasa', 0, 'plazo_fijo', config);
    near(r.impuesto, r.baseTributable * 0.4 - 2826173.64);
});

test('the rates saved by an older version do not come back', () => {
    const store = new Map([['cl_salary_calc_config', JSON.stringify({ TOPE_IMPONIBLE_UF: 84.3, TASA_CESANTIA_PLAZO_FIJO: 0.028 })]]);
    globalThis.localStorage = {
        getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key),
    };
    assert.deepEqual(loadConfig(), CONFIG_DEFAULT);
    saveConfig({ ...CONFIG_DEFAULT, UF: 50000 });
    assert.deepEqual([...store.values()].map(v => JSON.parse(v)).at(-1), { UF: 50000 });
    assert.equal(loadConfig().UF, 50000);
});
