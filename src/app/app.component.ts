import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HeaderLayoutComponent} from './shared/header-layout/header-layout.component';
import {CurrencyPipe} from './shared/pipes/CurrencyPipe.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderLayoutComponent, CurrencyPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'shopping-card';
}
