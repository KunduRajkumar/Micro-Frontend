import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Input,
  Output,
  signal
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProductListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {

  count1 = <Input>0;
  count2 = <Output>0;
  count3 = signal(0);
  showUpdate = signal(false);
  demoCount = signal(0);
  dynamicComputed = computed(() => {
    if(!this.showUpdate()){
      return "nothing to show here"
    }
    else {
      return `Count is: ${this.demoCount()}`;
    }
  });

  getCount() {
    console.log(this.dynamicComputed());
  }

  updateCount() {
    this.demoCount.update((value) => value + 1);
  }
  updateCondition(){
    this.showUpdate.update((value) => !value);
  }







}
