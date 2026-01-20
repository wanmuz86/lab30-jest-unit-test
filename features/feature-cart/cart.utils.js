export function addItem(cart, item) {
    // Spread operator in an array
    // It will create a copy of cart, and add new item at the end of it
  return [...cart, item];
}

export function removeItem(cart, id) {
  return cart.filter(item => item.id !== id);
}

export function calculateTotal(cart) {
    // to sum up the total cart Pirce
  return cart.reduce((sum, item) => sum + item.price, 0);
}
