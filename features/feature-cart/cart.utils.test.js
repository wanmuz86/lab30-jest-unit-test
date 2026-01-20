import { addItem, removeItem, calculateTotal } from './cart.utils';

// One test suite
// test scenario
describe('Cart Utilities', () => {
    // Test case 1 : Add items to cart
  test('adds item to cart', () => {
    
    // Test data cart, 
    // Test data new item
    const cart = [];
    const item = { id: 1, price: 10 };

    // Perform the test
    const result = addItem(cart, item);

    // Expected results
    expect(result.length).toBe(1);
    expect(result[0]).toEqual(item);
  });

  // Test case 2 : Remove items from cart
  test('removes item from cart', () => {


    const cart = [
      { id: 1, price: 10 },
      { id: 2, price: 20 },
    ];

    const result = removeItem(cart, 1);


    expect(result.length).toBe(1);
    expect(result[0].id).toBe(2);
  });

   // Test case 3 : Calculate to cart total price
  test('calculates total price', () => {
    
    const cart = [
      { price: 10 },
      { price: 20 },
    ];

    expect(calculateTotal(cart)).toBe(30);
  });
});
