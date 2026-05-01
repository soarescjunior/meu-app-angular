import { Component, signal } from '@angular/core';
import { Home } from './componentes/home/home';

@Component({
  selector: 'app-root',
  imports: [Home],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('meu-primeiro-projeto-angular');
}
