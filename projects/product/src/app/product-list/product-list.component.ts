import { Component, OnInit, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedUiService, CartItem } from 'shared-ui';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {

  private sharedService = inject(SharedUiService);

  products = signal<Product[]>([]);
  selectedQuantities = signal<{ [key: string]: number }>({});
  cartItems = this.sharedService.cartItems;
  cartTotal = this.sharedService.cartTotal;
  cartCount = this.sharedService.cartCount;

  ngOnInit(): void {
    this.loadProducts();
  }

  moveButton(button: HTMLButtonElement) {
    const randomX = Math.random() * (window.innerWidth - 100);
    const randomY = Math.random() * (window.innerHeight - 50);

    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
  }

  loadProducts(): void {
    // Sample product data
    const productList: Product[] = [
      {
        id: 'prod-001',
        name: 'Laptop',
        description: 'High-performance laptop with 16GB RAM',
        price: 999.99,
        image: 'laptop.png',
        stock: 5
      },
      {
        id: 'prod-002',
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with long battery life',
        price: 29.99,
        image: 'mouse.png',
        stock: 15
      },
      {
        id: 'prod-003',
        name: 'USB-C Cable',
        description: 'Fast charging USB-C cable 2 meters',
        price: 14.99,
        image: 'cable.png',
        stock: 30
      },
      {
        id: 'prod-004',
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with custom switches',
        price: 149.99,
        image: 'keyboard.png',
        stock: 8
      },
      {
        id: 'prod-005',
        name: 'Monitor Stand',
        description: 'Adjustable dual monitor stand with storage',
        price: 59.99,
        image: 'monitor-stand.png',
        stock: 12
      },
      {
        id: 'prod-006',
        name: 'Webcam 1080p',
        description: 'Crystal clear 1080p webcam with built-in microphone',
        price: 79.99,
        image: 'webcam.png',
        stock: 20
      }
    ];

    this.products.set(productList);

    // Initialize quantities
    const quantities: { [key: string]: number } = {};
    productList.forEach(product => {
      quantities[product.id] = 1;
    });
    this.selectedQuantities.set(quantities);
  }

  addToCart(product: Product): void {
    const quantity = this.selectedQuantities()[product.id] || 1;

    if (quantity > 0 && quantity <= product.stock) {
      const cartItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        description: product.description
      };

      this.sharedService.addToCart(cartItem);

      // Reset quantity for this product
      const quantities = this.selectedQuantities();
      quantities[product.id] = 1;
      this.selectedQuantities.set({ ...quantities });
    }
  }
}
