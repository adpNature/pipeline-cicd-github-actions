export const TIPOS_IVA = Object.freeze({
  general: 21,
  reducido: 10,
  superreducido: 4,
});

export function calcularIva(base, tipo = 'general') {
  if (typeof base !== 'number' || Number.isNaN(base) || base < 0) {
    throw new Error('La base imponible debe ser un número mayor o igual que 0');
  }
  if (!(tipo in TIPOS_IVA)) {
    throw new Error(`Tipo de IVA desconocido: ${tipo}. Usa: ${Object.keys(TIPOS_IVA).join(', ')}`);
  }

  const porcentaje = TIPOS_IVA[tipo];
  const cuota = redondear((base * porcentaje) / 100);

  return {
    base: redondear(base),
    tipo,
    porcentaje,
    cuota,
    total: redondear(base + cuota),
  };
}

function redondear(valor) {
  return Math.round(valor * 100) / 100;
}
