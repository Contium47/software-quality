import { describe, expect, test } from 'vitest';

import {
    calculateOrderTotal,
    calculateOrderWithDelivery,
} from '../src/order-utils.js';

describe('Order utils', () => {
    test('calculateOrderTotal(100, 3) returns 300', () => {
        const result = calculateOrderTotal(100, 3);
        expect(result).toBe(300);
    });

    test('calculateOrderWithDelivery(300, 100) returns 400', () => {
        const result = calculateOrderWithDelivery(300, 100);
        expect(result).toBe(400);
    });
});