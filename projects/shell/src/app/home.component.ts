import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-container">
      <!-- Header Section -->
      <div class="header-section">
        <h1>Shopping Management System</h1>
        <p>Manage your complete e-commerce business</p>
      </div>

      <!-- Quick Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number">250+</div>
          <div class="stat-label">Products</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">1,240</div>
          <div class="stat-label">Active Orders</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">48</div>
          <div class="stat-label">Orders Today</div>
        </div>
      </div>

      <!-- Main Modules -->
      <div class="modules-section">
        <div class="module-item products-module">
          <div class="module-header">
            <i class="bi bi-box2"></i>
            <h2>Products</h2>
          </div>
          <p>Manage your product inventory and details</p>
          <ul class="feature-list">
            <li>View all products</li>
            <li>Manage inventory</li>
            <li>Update prices</li>
          </ul>
          <a routerLink="/products" class="btn-module">View Products →</a>
        </div>

        <div class="module-item orders-module">
          <div class="module-header">
            <i class="bi bi-bag-check"></i>
            <h2>Orders</h2>
          </div>
          <p>Process and track customer orders</p>
          <ul class="feature-list">
            <li>New orders</li>
            <li>Track shipments</li>
            <li>Manage payments</li>
          </ul>
          <a routerLink="/orders" class="btn-module">View Orders →</a>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./home-new.component.scss']
})
export class HomeComponent {}
