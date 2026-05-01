import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home/home';
import { ContactComponent } from './contact/contact';
import { TasksComponent } from './tasks/tasks';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contato', component: ContactComponent },
  { path: 'tarefas', component: TasksComponent }
];
