/**
 * @format
 */

import React from 'react';
import App from '../App';

// Note: import explicitly to use the types shipped with jest.
import { it } from '@jest/globals';

// Note: test renderer must be required after react-native.
import { act, render, renderHook } from '@testing-library/react-native';
import CartProvider, { useCart } from '../src/provider/CartProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';


test('renders correctly', async () => {
  const root = render(<App />)
  expect(root).toBeTruthy()
});

test('should save cart items to storage', async () => {
  const { result } = renderHook(() => useCart(), {
    wrapper: CartProvider,
  })

  await act(async () => {
    result.current.incrementAddCartItem(1)
  })

  expect(AsyncStorage.setItem).toHaveBeenCalledWith(
    'cartItems',
    expect.any(String)
  )
})
