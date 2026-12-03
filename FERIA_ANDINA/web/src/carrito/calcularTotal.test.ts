import { describe, expect, it } from 'vitest';
import { calcularTotal } from './calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 para un carrito vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('calcula el total de un producto con descuento redondeado a 2 decimales', () => {
    expect(calcularTotal([{ precio: 19.99, cantidad: 3, descuento: 0.1 }])).toBe(53.97);
  });

  it('lanza un error si algún ítem tiene cantidad negativa', () => {
    expect(() => calcularTotal([{ precio: 100, cantidad: -1 }])).toThrowError(
      new Error('Cantidad inválida'),
    );
  });
});
