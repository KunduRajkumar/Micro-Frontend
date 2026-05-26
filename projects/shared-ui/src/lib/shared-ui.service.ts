import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description?: string;
  image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SharedUiService {
  // Common data
  commonData: any = {
    appName: 'Angular Module Federation',
  }

  // Signal for cart items
  cartItems = signal<CartItem[]>([]);

  // Computed signal for cart count
  cartCount = computed(() =>
      this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  // Computed signal for cart total
  cartTotal = computed(() =>
      this.cartItems().reduce((sum, item) => sum + (item.price * item.quantity), 0)
  );

  constructor() {}

  addToCart(item: CartItem): void {
    const existing = this.cartItems().find(i => i.id === item.id);
    if (existing) {
      this.cartItems.update(items =>
          items.map(i =>
              i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
          )
      );
    } else {
      this.cartItems.update(items => [...items, item]);
    }
  }

  removeFromCart(itemId: string): void {
    this.cartItems.update(items => items.filter(i => i.id !== itemId));
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  updateQuantity(itemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(itemId);
    } else {
      this.cartItems.update(items =>
          items.map(i =>
              i.id === itemId ? { ...i, quantity } : i
          )
      );
    }
  }
}
