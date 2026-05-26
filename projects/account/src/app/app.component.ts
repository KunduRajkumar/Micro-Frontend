import {Component, effect, inject, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OrdersComponent } from './orders/orders.component';
import {SharedUiService} from "shared-ui";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, OrdersComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  sharedService = inject(SharedUiService);

  //Effects
  count = signal(0);

  increment() {
    // this.count.update(value => value + 1);
    console.log("increment");
    this.a.update(value => value + 1);
  }
  //when not to use
  a = signal(0);
  b = signal(0);

  constructor() {
    // effect(() => {
    //   console.log(`Count value: ${this.count()}`);
    // });

    // this.a.set(1);
    //not to use
    effect(() => {
      console.log("executed effect", this.a(), this.b());
      // This will run whenever 'a' or 'b' changes, which can lead to unnecessary executions
      this.a.set(this.b() + 1);
    });
  }
}
