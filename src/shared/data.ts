import type { Pizza, Topping } from './types'

export const MENU: Pizza[] = [
  { id: 'margherita', name: 'Margherita', description: 'Tomato, mozzarella, basil', basePrice: 9 },
  { id: 'pepperoni', name: 'Pepperoni', description: 'Tomato, mozzarella, pepperoni', basePrice: 11 },
  { id: 'veggie', name: 'Garden Veggie', description: 'Peppers, onion, mushroom, olives', basePrice: 10.5 },
  { id: 'hawaiian', name: 'Hawaiian', description: 'Ham, pineapple, mozzarella', basePrice: 11.5 },
  { id: 'marinara', name: 'Marinara', description: 'Tomato, garlic, oregano (no cheese)', basePrice: 8 },
]

export const TOPPINGS: Topping[] = [
  { id: 'extra-cheese', name: 'Extra cheese', price: 1.5 },
  { id: 'mushrooms', name: 'Mushrooms', price: 1 },
  { id: 'olives', name: 'Olives', price: 0.75 },
  { id: 'jalapenos', name: 'Jalapeños', price: 0.75 },
  { id: 'pineapple', name: 'Pineapple', price: 1.25 },
  { id: 'truffle', name: 'Truffle oil', price: 3 },
]
