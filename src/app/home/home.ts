import { Component } from '@angular/core';
import { Signals } from '../components/signals/signals';

@Component({
  selector: 'app-home',
  imports: [Signals],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
