import { readFileSync } from 'node:fs';
import { calcularIva } from './calculadora.js';

const buildInfo = JSON.parse(readFileSync(new URL('./build-info.json', import.meta.url), 'utf8'));

const [baseArg = '100', tipo = 'general'] = process.argv.slice(2);

try {
  const r = calcularIva(Number(baseArg), tipo);
  console.log(`calculadora-iva v${buildInfo.version} (commit ${buildInfo.commit.slice(0, 7)})`);
  console.log(`Base: ${r.base.toFixed(2)} | IVA ${r.tipo} (${r.porcentaje} %): ${r.cuota.toFixed(2)} | Total: ${r.total.toFixed(2)}`);
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
