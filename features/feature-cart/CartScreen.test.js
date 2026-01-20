import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { CartScreen } from './CartScreen';


// Test Suite = CartScreen UI Test
describe('CartScreen UI', () => {

    // Show Initial empty cart
  test('shows initial empty cart', () => {
    
    const { getByTestId } = render(<CartScreen />);

// Initial test, expect it to be 0 (use the testID)

    expect(getByTestId('cart-count')).toHaveTextContent('Items: 0');
    expect(getByTestId('cart-total')).toHaveTextContent('Total: RM 0');
  });


  // Add Item when it is pressed
  test('adds item when button is pressed', () => {
    const { getByTestId } = render(<CartScreen />);

    const addButton = getByTestId('add-item-button');

    // Press the button
    fireEvent.press(addButton);

    expect(getByTestId('cart-count')).toHaveTextContent('Items: 1');
    expect(getByTestId('cart-total')).toHaveTextContent('Total: RM 10');
  });


  // Add multipe same item in the cart
  test('adds multiple items and updates total correctly', () => {
    const { getByTestId } = render(<CartScreen />);

    const addButton = getByTestId('add-item-button');

    fireEvent.press(addButton);
    fireEvent.press(addButton);
    fireEvent.press(addButton);

    expect(getByTestId('cart-count')).toHaveTextContent('Items: 3');
    expect(getByTestId('cart-total')).toHaveTextContent('Total: RM 30');
  });
});
