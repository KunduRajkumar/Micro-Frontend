import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedUiService, CartItem } from 'shared-ui';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent implements OnInit {

  private sharedService = inject(SharedUiService);

  cartItems = this.sharedService.cartItems;
  cartTotal = this.sharedService.cartTotal;
  orderPlaced = signal(false);
  orderNumber = signal('');

  ngOnInit(): void {
    // Signal-based reactivity - no subscription needed
  }

  updateQuantity(itemId: string, newQuantity: number): void {
    if (newQuantity > 0) {
      this.sharedService.updateQuantity(itemId, newQuantity);
    }
  }

  removeItem(itemId: string): void {
    this.sharedService.removeFromCart(itemId);
  }

  clearCart(): void {
    this.sharedService.clearCart();
    this.orderPlaced.set(false);
  }

  placeOrder(): void {
    if (this.cartItems().length > 0) {
      // Generate order number
      const newOrderNumber = 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
      this.orderNumber.set(newOrderNumber);
      this.orderPlaced.set(true);

      // Clear cart after 3 seconds
      setTimeout(() => {
        this.sharedService.clearCart();
        this.orderPlaced.set(false);
      }, 3000);
    }
  }

  continueShopping(): void {
    this.orderPlaced.set(false);
  }
}
