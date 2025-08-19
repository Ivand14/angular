import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  templateUrl: './counter-page.component.html',
  styles: `
    button{
      padding: 5px;
      width: 75px;
      margin: 5px 10px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CounterPageComponent {
  counter = 0;
  counterSingal = signal(0);
  sum = () => {
    this.counter++;
    this.counterSingal.update((current) => current+1);
  };
  rest = () => {
    if (this.counter === 0 || this.counterSingal() === 0) return;
    this.counter--;
    this.counterSingal.update((current) => current-1);
  };
  reset = () => {
    this.counter = 0;
    this.counterSingal.set(0);
  };
}
