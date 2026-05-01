import { Component } from '@angular/core';
import { NavbarComponent } from '../componentes/navbar/navbar';

@Component({
  selector: 'app-tasks',
  imports: [NavbarComponent],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.scss'],
})
export class TasksComponent {}

