import { Component } from '@angular/core';


@Component({
  templateUrl:'./counter-page.html',
})
export class CounterPageComponent {
  counter = 0;
  sum = () => {
    return this.counter++;
  };
  rest = () => {
    if (this.counter === 0) return;
    return this.counter--;
  };
  reset = () => {
    return (this.counter = 10);
  };
}
