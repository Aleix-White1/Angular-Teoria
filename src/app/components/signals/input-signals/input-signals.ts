import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-input-signals',
  imports: [],
  templateUrl: './input-signals.html',
  styleUrl: './input-signals.scss',
})
export class InputSignals {
  public value = input.required<number>();
  public value2 = output<string>();

  onClick() {
    this.value2.emit(`Output Hijo`);
  }

}
