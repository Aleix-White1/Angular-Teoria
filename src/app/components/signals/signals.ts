import { Component, computed, signal, effect, input } from '@angular/core';
import { InputSignals } from "./input-signals/input-signals";

@Component({
  selector: 'app-signals',
  imports: [InputSignals],
  templateUrl: './signals.html',
  styleUrl: './signals.scss',
})
export class Signals {
  public count = signal(0);

  public name = signal('Aleix');
  public price = signal(100);
  public tax = signal(0.21);

  public changeSingle = signal(false);

  public value2 = signal<string>('');

  constructor() {
    let prevValue = this.changeSingle();
    effect(() => {
      const currentValue = this.changeSingle();
      if (prevValue !== currentValue) {
        alert("Reaccionando al cambio de changeSingle (Effect): ");
      }
      prevValue = currentValue;
    });
  }

  public total() {
    return computed(() => this.price() * (1 + this.tax()));
  }

  public change() {
    if (this.changeSingle()) {
      this.changeSingle.set(false);
      return;
    }
    this.changeSingle.set(true);
  }
}
