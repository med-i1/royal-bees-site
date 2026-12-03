import { describe, it, expect } from 'vitest';
import { PRODUCTS } from '../../src/data/products';
import snapshot from './prices-2026-12-03.json';

describe('catalog prices', () => {
  it('match royalbeeseg.com as read on 2026-12-03', () => {
    const ours = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p.variants.map((v) => v.price)]));
    expect(ours).toEqual(snapshot);
  });
});
