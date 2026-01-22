import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar';
import { ProductListComponent } from "./components/product-list/product-list";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
  RouterOutlet,
  NavbarComponent
],
  templateUrl: './app.html'
})
export class AppComponent {}
